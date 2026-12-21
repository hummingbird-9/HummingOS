const DB_NAME = "hummingos-runtime";
const DB_VERSION = 2;
const APP_STORE_NAMES = ["apps", "accounts", "appData", "appFileData"];
const LEGACY = {
  prefs: "hummingos.desktop.prefs.v1",
  files: "hummingos.desktop.files.v1",
  bookmarks: "hummingos.desktop.bookmarks.v1",
  history: "hummingos.desktop.history.v1"
};

function requestValue(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB request failed"));
  });
}

function transactionValue(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error || new Error("IndexedDB transaction aborted"));
    transaction.onerror = () => reject(transaction.error || new Error("IndexedDB transaction failed"));
  });
}

function parseLegacy(key, fallback, raw = false) {
  try {
    const value = localStorage.getItem(key);
    if (value === null) return fallback;
    return raw ? value : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function makeId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function isTextFile(name, mime) {
  return /^text\//i.test(mime || "") || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini)$/i.test(name || "");
}

function safeCacheName(path) {
  return encodeURIComponent(path).replace(/%/g, "_") + ".cache";
}

export class HummingStorage {
  constructor(db, root, onLog = () => {}) {
    this.db = db;
    this.root = root;
    this.opfsAvailable = Boolean(root);
    this.onLog = onLog;
    this.version = "";
    this.cacheCount = 0;
  }

  log(level, message, detail = "") {
    this.onLog(level, message, detail);
  }

  async get(storeName, key) {
    const tx = this.db.transaction(storeName, "readonly");
    const done = transactionValue(tx);
    const result = await requestValue(tx.objectStore(storeName).get(key));
    await done;
    return result;
  }

  async getAll(storeName) {
    const tx = this.db.transaction(storeName, "readonly");
    const done = transactionValue(tx);
    const result = await requestValue(tx.objectStore(storeName).getAll());
    await done;
    return result;
  }

  async put(storeName, value) {
    const tx = this.db.transaction(storeName, "readwrite");
    const done = transactionValue(tx);
    tx.objectStore(storeName).put(value);
    await done;
    return true;
  }

  async delete(storeName, key) {
    const tx = this.db.transaction(storeName, "readwrite");
    const done = transactionValue(tx);
    tx.objectStore(storeName).delete(key);
    await done;
  }

  async getAppState(key, fallback = null) {
    const row = await this.get("appState", key);
    return row ? row.value : fallback;
  }

  async setAppState(key, value) {
    await this.put("appState", { key, value, updated: Date.now() });
    this.log("debug", "IndexedDB application state saved", key);
    return true;
  }

  async loadAppState() {
    const rows = await this.getAll("appState");
    const state = {};
    for (const row of rows) state[row.key] = row.value;
    return state;
  }

  async getSystemMetadata(key, fallback = null) {
    const row = await this.get("system", key);
    return row ? row.value : fallback;
  }

  async setSystemMetadata(key, value) {
    return this.put("system", { key, value, updated: Date.now() });
  }

  async directory(parts, create = true) {
    if (!this.root) return null;
    let dir = this.root;
    for (const part of parts) dir = await dir.getDirectoryHandle(part, { create });
    return dir;
  }

  async ensureWorkspace() {
    if (!this.root) {
      this.log("warn", "OPFS is not available", "Workspace content will use IndexedDB Blob storage.");
      return;
    }
    await this.directory(["home", "Workspace"]);
    await this.directory(["home", "Downloads"]);
    await this.directory(["home", "hummingbird", "Desktop"]);
    await this.directory(["system", "cache"]);
    await this.directory(["apps"]);
    this.log("info", "OPFS virtual directories prepared", "/home/Workspace · /home/Downloads · /home/hummingbird/Desktop · /system/cache · /apps");
  }

  async migrateLegacyData() {
    if (await this.getSystemMetadata("legacyLocalStorageMigrationV1", false)) {
      this.log("debug", "Legacy browser storage migration already completed");
      return;
    }
    this.log("info", "Checking existing HummingOS browser storage");
    const pairs = [
      ["prefs", LEGACY.prefs, {} , false],
      ["bookmarks", LEGACY.bookmarks, [], false],
      ["history", LEGACY.history, [], false]
    ];
    for (const [key, legacyKey, fallback, raw] of pairs) {
      if (await this.getAppState(key, undefined) !== undefined) continue;
      const value = parseLegacy(legacyKey, fallback, raw);
      if (value !== fallback || localStorage.getItem(legacyKey) !== null) {
        await this.setAppState(key, value);
        this.log("info", "Migrated existing application state", key);
      }
    }
    const oldFiles = parseLegacy(LEGACY.files, []);
    if (Array.isArray(oldFiles)) {
      const ids = new Set((await this.listFiles()).map(file => file.id));
      let moved = 0;
      for (const item of oldFiles) {
        if (!item || !item.id || ids.has(String(item.id))) continue;
        await this.writeFile({
          id: String(item.id),
          name: item.name || "Imported.txt",
          content: String(item.content || ""),
          mime: "text/plain",
          updated: Number(item.updated) || Date.now()
        });
        moved++;
      }
      this.log("info", "Migrated old workspace files", moved + " file(s) moved into the OPFS VFS");
    }
    await this.setSystemMetadata("legacyLocalStorageMigrationV1", true);
  }

  async initialize() {
    await this.ensureWorkspace();
    await this.migrateLegacyData();
    await this.setSystemMetadata("schemaVersion", DB_VERSION);
    await this.setSystemMetadata("lastBoot", new Date().toISOString());
    let estimate = null;
    try { estimate = await navigator.storage?.estimate?.(); } catch {}
    if (estimate) {
      const used = Math.round((estimate.usage || 0) / 1048576 * 10) / 10;
      const quota = Math.round((estimate.quota || 0) / 1048576);
      this.log("info", "Storage quota checked", used + " MB used / " + quota + " MB available");
    }
    try {
      if (navigator.storage?.persist) {
        const granted = await navigator.storage.persist();
        this.log("info", "Persistent storage request", granted ? "Granted by browser" : "Not granted; browser may evict data under pressure");
      }
    } catch (error) {
      this.log("warn", "Persistent storage request did not complete", error?.message || String(error));
    }
    this.log("info", "IndexedDB system stores ready", Array.from(this.db.objectStoreNames).join(", "));
  }

  async cacheFileHandle(path, create = false) {
    const dir = await this.directory(["system", "cache"], create);
    if (!dir) return null;
    return dir.getFileHandle(safeCacheName(path), { create });
  }

  async readCachedAsset(path, version) {
    const record = await this.get("cacheIndex", path);
    if (!record || record.version !== version) return null;
    try {
      if (record.backend === "opfs" && this.root) {
        const handle = await this.cacheFileHandle(path, false);
        const file = await handle.getFile();
        if (file.size !== record.bytes) return null;
        return file;
      }
      if (record.backend === "indexeddb") {
        const row = await this.get("cacheData", path);
        if (row?.blob && row.blob.size === record.bytes) return row.blob;
      }
    } catch {}
    return null;
  }

  async downloadResources(manifest, { version, baseURL, onProgress = () => {} } = {}) {
    const list = Array.isArray(manifest) ? manifest : [];
    this.version = String(version || "hummingos-cache-v1");
    const totalBytes = list.reduce((sum, item) => sum + Math.max(1, Number(item.bytes) || 1), 0);
    let completedBytes = 0;
    let reused = 0;
    let downloaded = 0;
    let failed = 0;
    const files = [];
    this.log("info", "PHASE 1/2 · DOWNLOAD", list.length + " files · " + (totalBytes / 1048576).toFixed(1) + " MB expected");
    onProgress(0, "Preparing download list", 0, list.length, 0);

    for (let index = 0; index < list.length; index++) {
      const item = list[index];
      const path = String(item.path || "");
      const expectedBytes = Math.max(1, Number(item.bytes) || 1);
      if (!path) continue;
      const cachedBlob = await this.readCachedAsset(path, this.version);
      if (cachedBlob) {
        files.push({ item, blob: null, cached: true, bytes: cachedBlob.size, mime: cachedBlob.type || "application/octet-stream" });
        completedBytes += expectedBytes;
        reused++;
        this.log("cache", "DOWNLOAD SKIPPED · ALREADY CACHED", path + " · " + cachedBlob.size + " bytes");
        onProgress(Math.min(100, completedBytes / totalBytes * 100), "Already downloaded · " + path, index + 1, list.length, completedBytes);
        continue;
      }

      this.log("info", "DOWNLOAD GET", path + " · " + expectedBytes + " bytes expected");
      const chunks = [];
      let bytesRead = 0;
      try {
        const url = new URL(path, baseURL || location.href);
        this.log("debug", "fetch(" + JSON.stringify(url.href) + ", { cache: 'no-cache' })");
        const response = await fetch(url.href, { cache: "no-cache", credentials: "same-origin" });
        if (!response.ok) throw new Error("HTTP " + response.status + " " + response.statusText);
        const mime = response.headers.get("content-type") || "application/octet-stream";
        if (response.body?.getReader) {
          const reader = response.body.getReader();
          while (true) {
            const result = await reader.read();
            if (result.done) break;
            chunks.push(result.value);
            bytesRead += result.value.byteLength;
            const partial = Math.min(expectedBytes, bytesRead);
            const percent = (completedBytes + partial) / totalBytes * 100;
            onProgress(Math.min(100, percent), "Downloading · " + path, index + 1, list.length, completedBytes + bytesRead);
          }
        } else {
          const buffer = await response.arrayBuffer();
          chunks.push(buffer);
          bytesRead = buffer.byteLength;
          onProgress(Math.min(100, (completedBytes + Math.min(expectedBytes, bytesRead)) / totalBytes * 100), "Downloading · " + path, index + 1, list.length, completedBytes + bytesRead);
        }
        const blob = new Blob(chunks, { type: mime });
        files.push({ item, blob, cached: false, bytes: bytesRead, mime });
        completedBytes += expectedBytes;
        downloaded++;
        this.log("info", "DOWNLOAD COMPLETE", path + " · " + bytesRead + " bytes received · held for install");
        onProgress(Math.min(100, completedBytes / totalBytes * 100), "Downloaded " + (index + 1) + " / " + list.length + " · " + path, index + 1, list.length, completedBytes);
      } catch (error) {
        failed++;
        this.log(item.required ? "error" : "warn", "DOWNLOAD FAILED", path + " · " + (error?.message || String(error)));
        if (item.required) throw new Error("Required HummingOS file could not be downloaded: " + path + " — " + (error?.message || String(error)));
        files.push({ item, blob: null, cached: false, failed: true, bytes: 0, mime: "application/octet-stream" });
        completedBytes += expectedBytes;
        onProgress(Math.min(100, completedBytes / totalBytes * 100), "Skipped optional file · " + path, index + 1, list.length, completedBytes);
      }
    }
    onProgress(100, "Download stage complete · " + downloaded + " downloaded · " + reused + " already cached", list.length, list.length, completedBytes);
    this.log("info", "PHASE 1/2 COMPLETE", downloaded + " downloads · " + reused + " cache hits · " + failed + " optional failures");
    return { files, version: this.version, downloaded, reused, failed, count: list.length, bytes: completedBytes };
  }

  async installResources(batch, { onProgress = () => {} } = {}) {
    const files = Array.isArray(batch?.files) ? batch.files : [];
    const total = Math.max(1, files.length);
    let installed = 0;
    let reused = 0;
    let failed = Number(batch?.failed) || 0;
    let bytesWritten = 0;
    this.log("info", "PHASE 2/2 · INSTALL", files.length + " downloaded or cached entries · destination=OPFS+IndexedDB");
    onProgress(0, "Preparing OPFS and IndexedDB destinations", 0, files.length, 0);

    for (let index = 0; index < files.length; index++) {
      const entry = files[index];
      const path = String(entry.item?.path || "");
      if (!path || entry.failed) {
        onProgress((index + 1) / total * 100, "Skipping failed optional file · " + path, index + 1, files.length, bytesWritten);
        continue;
      }
      if (entry.cached) {
        reused++;
        this.log("cache", "VERIFY CACHE", path + " · existing OPFS/IndexedDB entry retained");
        onProgress((index + 1) / total * 100, "Verified cached file · " + path, index + 1, files.length, bytesWritten);
        continue;
      }

      let writable = null;
      try {
        const blob = entry.blob;
        if (!(blob instanceof Blob)) throw new Error("Downloaded file data is missing from the staging buffer.");
        let backend = "indexeddb";
        if (this.root) {
          const handle = await this.cacheFileHandle(path, true);
          writable = await handle.createWritable();
          this.log("code", "OPFS getFileHandle('/system/cache/" + safeCacheName(path) + "', { create: true })");
          await writable.write(blob);
          await writable.close();
          writable = null;
          backend = "opfs";
          this.log("info", "OPFS WRITE COMPLETE", "/system/cache/" + safeCacheName(path) + " · " + blob.size + " bytes");
        } else {
          this.log("code", "IndexedDB.put('cacheData', { path: " + JSON.stringify(path) + ", blob })");
          await this.put("cacheData", { path, blob, version: this.version, updated: Date.now() });
          this.log("info", "INDEXEDDB BLOB STORED", path + " · " + blob.size + " bytes");
        }
        await this.put("cacheIndex", {
          path,
          version: this.version,
          bytes: blob.size,
          backend,
          mime: entry.mime || blob.type || "application/octet-stream",
          updated: Date.now()
        });
        this.log("debug", "INDEXEDDB INDEX COMMIT", path + " · backend=" + backend + " · bytes=" + blob.size);
        installed++;
        bytesWritten += blob.size;
      } catch (error) {
        try { await writable?.abort?.(); } catch {}
        failed++;
        this.log(entry.item?.required ? "error" : "warn", "INSTALL FAILED", path + " · " + (error?.message || String(error)));
        if (entry.item?.required) throw new Error("Required HummingOS file could not be installed: " + path + " — " + (error?.message || String(error)));
      }
      onProgress((index + 1) / total * 100, "Installing " + (index + 1) + " / " + total + " · " + path, index + 1, files.length, bytesWritten);
    }

    await this.setSystemMetadata("cacheVersion", this.version);
    await this.setSystemMetadata("cacheFiles", { count: installed + reused, failed, updated: Date.now() });
    this.log("info", "INDEXEDDB SYSTEM METADATA COMMITTED", "cacheVersion · cacheFiles · cacheIndex");
    onProgress(100, "Install complete · OPFS files and IndexedDB metadata verified", files.length, files.length, bytesWritten);
    this.log("info", "PHASE 2/2 COMPLETE", installed + " installed · " + reused + " reused · " + failed + " failed");
    return { installed, reused, failed, count: files.length, bytesWritten, version: this.version };
  }

  async cacheResources(manifest, options = {}) {
    const downloaded = await this.downloadResources(manifest, {
      ...options,
      onProgress: (percent, phase, index, total, bytes) => options.onProgress?.(percent * 0.5, "Download · " + phase, index, total, bytes)
    });
    const installed = await this.installResources(downloaded, {
      onProgress: (percent, phase, index, total, bytes) => options.onProgress?.(50 + percent * 0.5, "Install · " + phase, index, total, bytes)
    });
    return { ...downloaded, ...installed, downloaded: downloaded.downloaded, cached: downloaded.reused + installed.reused };
  }

  async getCachedAsset(path, version = this.version) {
    const blob = await this.readCachedAsset(path, version);
    if (!blob) throw new Error("Cached HummingOS asset is missing or outdated: " + path);
    return blob;
  }

  async listFiles() {
    const rows = await this.getAll("files");
    return rows.sort((a, b) => Number(b.updated || 0) - Number(a.updated || 0));
  }

  async writeFile({ id, name, content, mime = "text/plain", updated = Date.now() }) {
    const fileId = id || makeId();
    const safeName = String(name || "Untitled.txt").replace(/[\\\/\0]/g, "_").slice(0, 180) || "Untitled.txt";
    const blob = content instanceof Blob ? content : new Blob([String(content ?? "")], { type: mime || "text/plain" });
    const backend = this.root ? "opfs" : "indexeddb";
    const path = "home/Workspace/" + fileId + ".dat";
    if (this.root) {
      const dir = await this.directory(["home", "Workspace"]);
      const handle = await dir.getFileHandle(fileId + ".dat", { create: true });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
    } else {
      await this.put("fileData", { id: fileId, blob });
    }
    let indexedText = "";
    if (isTextFile(safeName, mime) && blob.size <= 2097152) {
      try { indexedText = (await blob.text()).toLocaleLowerCase(); } catch {}
    }
    const metadata = {
      id: fileId,
      name: safeName,
      mime: mime || blob.type || "application/octet-stream",
      size: blob.size,
      updated,
      path: backend === "opfs" ? path : "indexeddb:" + fileId,
      backend
    };
    const tx = this.db.transaction(["files", "search"], "readwrite");
    const done = transactionValue(tx);
    tx.objectStore("files").put(metadata);
    tx.objectStore("search").put({ id: fileId, name: safeName.toLocaleLowerCase(), text: indexedText, updated });
    await done;
    this.log("info", "VFS write", safeName + " · " + blob.size + " bytes · " + backend.toUpperCase());
    return metadata;
  }

  async createFile(name = "Untitled.txt", content = "") {
    return this.writeFile({ id: makeId(), name, content, mime: "text/plain" });
  }

  async importFile(file) {
    if (!(file instanceof Blob)) throw new TypeError("A File or Blob is required.");
    this.log("info", "VFS import started", (file.name || "Imported file") + " · " + file.size + " bytes");
    return this.writeFile({
      id: makeId(),
      name: file.name || "Imported file",
      content: file,
      mime: file.type || (isTextFile(file.name || "", "") ? "text/plain" : "application/octet-stream"),
      updated: Date.now()
    });
  }

  async readFile(id) {
    const metadata = await this.get("files", id);
    if (!metadata) throw new Error("File metadata was not found.");
    let blob;
    if (metadata.backend === "opfs" && this.root) {
      const dir = await this.directory(["home", "Workspace"], false);
      const handle = await dir.getFileHandle(id + ".dat", { create: false });
      blob = await handle.getFile();
    } else {
      const row = await this.get("fileData", id);
      if (!row?.blob) throw new Error("File data was not found.");
      blob = row.blob;
    }
    return isTextFile(metadata.name, metadata.mime) ? blob.text() : blob;
  }

  async deleteFile(id) {
    const metadata = await this.get("files", id);
    if (metadata?.backend === "opfs" && this.root) {
      try {
        const dir = await this.directory(["home", "Workspace"], false);
        await dir.removeEntry(id + ".dat");
      } catch (error) {
        this.log("warn", "OPFS file cleanup failed", error?.message || String(error));
      }
    }
    const tx = this.db.transaction(["files", "search", "fileData"], "readwrite");
    const done = transactionValue(tx);
    tx.objectStore("files").delete(id);
    tx.objectStore("search").delete(id);
    tx.objectStore("fileData").delete(id);
    await done;
    this.log("info", "VFS delete", metadata?.name || id);
  }

  async storeGet(storeName, key) {
    return this.get(storeName, key);
  }

  async storeGetAll(storeName) {
    return this.getAll(storeName);
  }

  async storePut(storeName, value) {
    return this.put(storeName, value);
  }

  async storeDelete(storeName, key) {
    return this.delete(storeName, key);
  }

  /* ---- Virtual file system access for the Files app ---- */
  async vfsBackendInfo() {
    const stores = Array.from(this.db.objectStoreNames);
    return { opfs: Boolean(this.root), stores, dbName: DB_NAME };
  }

  vfsNormalizePath(path) {
    const raw = String(path || "").replace(/\\/g, "/").split("/").filter(part => part && part !== ".");
    const parts = [];
    for (const part of raw) {
      if (part === "..") parts.pop();
      else parts.push(part);
    }
    return parts.join("/");
  }

  async vfsList(path = "") {
    const base = this.vfsNormalizePath(path);
    const entries = [];
    const seen = new Set();
    if (this.root) {
      let dir = this.root;
      let ok = true;
      if (base) {
        try {
          for (const part of base.split("/")) dir = await dir.getDirectoryHandle(part, { create: false });
        } catch { ok = false; }
      }
      if (ok) {
        try {
          for await (const [name, handle] of dir.entries()) {
            if (name === ".keep") continue;
            const full = base ? base + "/" + name : name;
            const key = "opfs:" + full;
            seen.add(full);
            let size = 0;
            let updated = 0;
            if (handle.kind === "file") {
              try { const file = await handle.getFile(); size = file.size; updated = file.lastModified || 0; } catch {}
            }
            entries.push({ key, name, kind: handle.kind === "directory" ? "dir" : "file", path: full, backend: "opfs", size, updated });
          }
        } catch {}
      }
    }
    // IndexedDB files that have a virtual filesystem path.
    try {
      const metas = await this.getAll("files");
      for (const meta of metas) {
        const rawPath = typeof meta.path === "string" ? meta.path : "";
        if (!rawPath || rawPath.startsWith("indexeddb:") || /^home\/Workspace\/[^/]+\.dat$/.test(rawPath)) continue;
        const logical = this.vfsNormalizePath(rawPath);
        if (!logical) continue;
        let rel = logical;
        if (base) {
          if (!logical.startsWith(base + "/")) continue;
          rel = logical.slice(base.length + 1);
        }
        if (!rel) continue;
        const slash = rel.indexOf("/");
        if (slash >= 0) {
          const dirName = rel.slice(0, slash);
          const dirPath = base ? base + "/" + dirName : dirName;
          if (!seen.has(dirPath)) {
            seen.add(dirPath);
            entries.push({ key: "idb:dir:" + dirPath, name: dirName, kind: "dir", path: dirPath, backend: "indexeddb", size: 0, updated: 0 });
          }
          continue;
        }
        if (rel === ".keep") continue;
        if (seen.has(logical)) continue;
        seen.add(logical);
        entries.push({ key: "idb:" + meta.id, name: rel, kind: "file", path: logical, backend: "indexeddb", size: meta.size || 0, updated: meta.updated || 0, indexedId: meta.id });
      }
    } catch {}
    entries.sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === "dir" ? -1 : 1));
    return entries;
  }

  async vfsResolve(path) {
    const clean = this.vfsNormalizePath(path);
    if (!clean) return null;
    if (this.root) {
      try {
        const parts = clean.split("/");
        let dir = this.root;
        for (const part of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(part, { create: false });
        const handle = await dir.getFileHandle(parts[parts.length - 1], { create: false });
        const file = await handle.getFile();
        return { kind: "opfs", file, size: file.size, updated: file.lastModified || 0 };
      } catch {}
    }
    try {
      const metas = await this.getAll("files");
      const meta = metas.find(m => {
        const rawPath = typeof m.path === "string" ? m.path : "";
        if (!rawPath || rawPath.startsWith("indexeddb:") || /^home\/Workspace\/[^/]+\.dat$/.test(rawPath)) return false;
        return this.vfsNormalizePath(rawPath) === clean;
      });
      if (meta) {
        const blob = await this.readFile(meta.id);
        return { kind: "indexed", meta, blob: blob instanceof Blob ? blob : new Blob([blob]), size: meta.size || 0, updated: meta.updated || 0 };
      }
    } catch {}
    return null;
  }

  async vfsReadBlob(path) {
    const resolved = await this.vfsResolve(path);
    if (!resolved) throw new Error("File not found: /" + this.vfsNormalizePath(path));
    if (resolved.kind === "opfs") return resolved.file;
    return resolved.blob;
  }

  async vfsReadText(path) {
    const blob = await this.vfsReadBlob(path);
    return blob.text();
  }

  async vfsWriteBlob(path, blob) {
    const clean = this.vfsNormalizePath(path);
    if (!clean) throw new Error("A file path is required.");
    const data = blob instanceof Blob ? blob : new Blob([blob]);
    const isVirtualMeta = (m) => {
      const rawPath = typeof m.path === "string" ? m.path : "";
      return Boolean(rawPath) && !rawPath.startsWith("indexeddb:") && !/^home\/Workspace\/[^/]+\.dat$/.test(rawPath) && this.vfsNormalizePath(rawPath) === clean;
    };
    if (this.root) {
      const parts = clean.split("/");
      let dir = this.root;
      for (const part of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(part, { create: true });
      const handle = await dir.getFileHandle(parts[parts.length - 1], { create: true });
      const writable = await handle.createWritable();
      await writable.write(data);
      await writable.close();
      try {
        const metas = await this.getAll("files");
        for (const meta of metas) {
          if (!isVirtualMeta(meta)) continue;
          const tx = this.db.transaction(["files", "search", "fileData"], "readwrite");
          const done = transactionValue(tx);
          tx.objectStore("files").delete(meta.id);
          tx.objectStore("search").delete(meta.id);
          tx.objectStore("fileData").delete(meta.id);
          await done;
        }
      } catch {}
      return { backend: "opfs", path: clean, size: data.size };
    }
    const metas = await this.getAll("files");
    const existing = metas.find(isVirtualMeta);
    const meta = await this.writeFile({
      id: existing?.id || makeId(),
      name: existing?.name || clean.split("/").pop(),
      content: data,
      mime: data.type || "application/octet-stream",
      updated: Date.now()
    });
    try {
      const stored = await this.get("files", meta.id);
      if (stored) {
        stored.path = clean;
        await this.put("files", stored);
        meta.path = clean;
      }
    } catch {}
    return { backend: "indexeddb", path: clean, size: data.size, meta };
  }

  async vfsWriteText(path, text) {
    return this.vfsWriteBlob(path, new Blob([String(text ?? "")], { type: "text/plain" }));
  }

  async vfsMakeDir(path) {
    const clean = this.vfsNormalizePath(path);
    if (!clean) throw new Error("A folder path is required.");
    if (this.root) {
      let dir = this.root;
      for (const part of clean.split("/")) dir = await dir.getDirectoryHandle(part, { create: true });
      return { backend: "opfs", path: clean };
    }
    const blob = new Blob([""], { type: "text/plain" });
    return this.vfsWriteText(clean + "/.keep", "");
  }

  async vfsDelete(path) {
    const clean = this.vfsNormalizePath(path);
    if (!clean) throw new Error("A file path is required.");
    let removed = false;
    if (this.root) {
      try {
        const parts = clean.split("/");
        let dir = this.root;
        for (const part of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(part, { create: false });
        await dir.removeEntry(parts[parts.length - 1], { recursive: true });
        removed = true;
      } catch {}
    }
    const metas = await this.getAll("files");
    for (const m of metas) {
      const rawPath = typeof m.path === "string" ? m.path : "";
      if (!rawPath || rawPath.startsWith("indexeddb:") || /^home\/Workspace\/[^/]+\.dat$/.test(rawPath)) continue;
      const logical = this.vfsNormalizePath(rawPath);
      if (logical === clean || logical.startsWith(clean + "/")) {
        await this.deleteFile(m.id);
        removed = true;
      }
    }
    return removed;
  }

  async storageEstimate() {
    try { return (await navigator.storage?.estimate?.()) || null; } catch { return null; }
  }

  cleanAppPath(path) {
    const parts = String(path || "").replace(/\\/g, "/").split("/").filter(part => part && part !== "." && part !== ".." && !part.includes("\0"));
    if (!parts.length) throw new Error("A file path is required.");
    return parts.map(part => part.replace(/[^A-Za-z0-9._-]/g, "_")).join("/");
  }

  cleanAppId(appId) {
    return String(appId || "").replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 80) || "app";
  }

  async appWriteFile(appId, path, content) {
    const id = this.cleanAppId(appId), clean = this.cleanAppPath(path);
    const blob = content instanceof Blob ? content : new Blob([content]);
    if (this.root) {
      const dir = await this.directory(["apps", id, "data", ...clean.split("/").slice(0, -1)]);
      const name = clean.split("/").pop();
      const handle = await dir.getFileHandle(name, { create: true });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return { backend: "opfs", path: "/apps/" + id + "/data/" + clean, size: blob.size };
    }
    await this.put("appFileData", { key: id + ":data/" + clean, blob, updated: Date.now() });
    return { backend: "indexeddb", path: "/apps/" + id + "/data/" + clean, size: blob.size };
  }

  async appReadFile(appId, path) {
    const id = this.cleanAppId(appId), clean = this.cleanAppPath(path);
    try {
      if (this.root) {
        const dir = await this.directory(["apps", id, "data", ...clean.split("/").slice(0, -1)], false);
        const handle = await dir.getFileHandle(clean.split("/").pop(), { create: false });
        return await handle.getFile();
      }
      const row = await this.get("appFileData", id + ":data/" + clean);
      return row?.blob || null;
    } catch { return null; }
  }

  async appListFiles(appId) {
    const id = this.cleanAppId(appId), names = [];
    if (this.root) {
      try {
        const dir = await this.directory(["apps", id, "data"], false);
        const walk = async (handle, prefix) => {
          for await (const [name, entry] of handle.entries()) {
            if (entry.kind === "file") names.push(prefix + name);
            else if (entry.kind === "directory") await walk(entry, prefix + name + "/");
          }
        };
        await walk(dir, "");
        return names.sort();
      } catch { return []; }
    }
    const rows = await this.getAll("appFileData");
    const prefix = id + ":data/";
    return rows.filter(row => typeof row.key === "string" && row.key.startsWith(prefix)).map(row => row.key.slice(prefix.length)).sort();
  }

  async appRemoveFile(appId, path) {
    const id = this.cleanAppId(appId), clean = this.cleanAppPath(path);
    if (this.root) {
      try {
        const dir = await this.directory(["apps", id, "data", ...clean.split("/").slice(0, -1)], false);
        await dir.removeEntry(clean.split("/").pop());
      } catch {}
    }
    await this.delete("appFileData", id + ":data/" + clean);
  }

  async appWritePackage(appId, content) {
    const id = this.cleanAppId(appId);
    const blob = content instanceof Blob ? content : new Blob([content], { type: "application/x-hummingos-package" });
    if (this.root) {
      const dir = await this.directory(["apps", id]);
      const handle = await dir.getFileHandle("package.hmng", { create: true });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return { backend: "opfs", path: "/apps/" + id + "/package.hmng", size: blob.size };
    }
    await this.put("appFileData", { key: id + ":package.hmng", blob, updated: Date.now() });
    return { backend: "indexeddb", path: "/apps/" + id + "/package.hmng", size: blob.size };
  }

  async appReadPackage(appId) {
    const id = this.cleanAppId(appId);
    try {
      if (this.root) {
        const dir = await this.directory(["apps", id], false);
        const handle = await dir.getFileHandle("package.hmng", { create: false });
        return await handle.getFile();
      }
      const row = await this.get("appFileData", id + ":package.hmng");
      return row?.blob || null;
    } catch { return null; }
  }

  async appRemoveAll(appId) {
    const id = this.cleanAppId(appId);
    if (this.root) {
      try {
        const appsDir = await this.directory(["apps"], false);
        await appsDir.removeEntry(id, { recursive: true });
      } catch {}
    }
    const rows = await this.getAll("appFileData");
    for (const row of rows) {
      if (typeof row.key === "string" && row.key.startsWith(id + ":")) await this.delete("appFileData", row.key);
    }
    const dataRows = await this.getAll("appData");
    for (const row of dataRows) {
      if (typeof row.key === "string" && row.key.startsWith(id + ":")) await this.delete("appData", row.key);
    }
  }

  async searchFiles(query = "") {
    const term = String(query).trim().toLocaleLowerCase();
    if (!term) return this.listFiles();
    const [files, indexes] = await Promise.all([this.getAll("files"), this.getAll("search")]);
    const index = new Map(indexes.map(row => [row.id, row]));
    return files.filter(file => {
      const row = index.get(file.id);
      return (row?.name || file.name.toLocaleLowerCase()).includes(term) || (row?.text || "").includes(term);
    }).sort((a, b) => Number(b.updated || 0) - Number(a.updated || 0));
  }
}

export async function openHummingStorage({ onLog = () => {} } = {}) {
  const log = (level, message, detail = "") => onLog(level, message, detail);
  if (!("indexedDB" in window)) throw new Error("IndexedDB is unavailable in this browser.");
  log("info", "Opening IndexedDB system database", DB_NAME + " · schema v" + DB_VERSION);
  const request = indexedDB.open(DB_NAME, DB_VERSION);
  request.onupgradeneeded = () => {
    const db = request.result;
    if (!db.objectStoreNames.contains("system")) db.createObjectStore("system", { keyPath: "key" });
    if (!db.objectStoreNames.contains("appState")) db.createObjectStore("appState", { keyPath: "key" });
    if (!db.objectStoreNames.contains("files")) {
      const files = db.createObjectStore("files", { keyPath: "id" });
      files.createIndex("name", "name", { unique: false });
      files.createIndex("updated", "updated", { unique: false });
    }
    if (!db.objectStoreNames.contains("search")) db.createObjectStore("search", { keyPath: "id" });
    if (!db.objectStoreNames.contains("fileData")) db.createObjectStore("fileData", { keyPath: "id" });
    if (!db.objectStoreNames.contains("cacheIndex")) db.createObjectStore("cacheIndex", { keyPath: "path" });
    if (!db.objectStoreNames.contains("cacheData")) db.createObjectStore("cacheData", { keyPath: "path" });
    for (const name of APP_STORE_NAMES) {
      if (db.objectStoreNames.contains(name)) continue;
      db.createObjectStore(name, { keyPath: name === "apps" || name === "accounts" ? "id" : "key" });
    }
  };
  const db = await requestValue(request);
  log("info", "IndexedDB opened", Array.from(db.objectStoreNames).join(", "));
  let root = null;
  try {
    if (window.isSecureContext && navigator.storage?.getDirectory) {
      root = await navigator.storage.getDirectory();
      log("info", "OPFS root opened", "Origin Private File System is ready.");
    } else {
      log("warn", "OPFS is unavailable", "The VFS cache will use IndexedDB Blob storage.");
    }
  } catch (error) {
    log("warn", "OPFS could not be opened", error?.message || String(error));
  }
  const storage = new HummingStorage(db, root, log);
  await storage.initialize();
  return storage;
}
