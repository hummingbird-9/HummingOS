import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { compilerDir } from './adapters/bundler';
import { buildProject } from './build';

export interface PreviewServerOptions {
  port?: number;
  host?: string;
  log?: (message: string) => void;
}

export interface PreviewServer {
  url: string;
  port: number;
  close(): Promise<void>;
  hasRuntime: boolean;
}

function findRuntimeBundle(): string | null {
  const candidates = [
    path.resolve(compilerDir(), '../../../assets/platform/hmng-runner.js'),
    path.resolve(process.cwd(), 'assets/platform/hmng-runner.js')
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function harnessHtml(hasRuntime: boolean, title: string): string {
  const safeTitle = title.replace(/[<>&"]/g, '');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle} — HMNG Preview</title>
<style>
html,body{margin:0;height:100%;background:#111317;color:#e7edf3;font:14px system-ui,sans-serif}
body{display:flex;flex-direction:column}
header{padding:8px 14px;border-bottom:1px solid #ffffff1c;font-size:12px;color:#9aa4ae;display:flex;justify-content:space-between;gap:12px}
#status{padding:24px;text-align:center;color:#9aa4ae}
#root{flex:1;min-height:0;display:none}
#root.active{display:flex;flex-direction:column}
iframe{flex:1;width:100%;height:100%;border:0;background:#fff}
</style>
</head>
<body>
<header><strong>${safeTitle}</strong><span>HMNG preview host</span></header>
<div id="status">${hasRuntime ? 'Starting the HMNG runtime…' : 'The HummingOS HMNG runtime bundle (assets/platform/hmng-runner.js) is not built yet. Run "pnpm build" or "npm run build" in the HummingOS repository, then reload this page.'}</div>
<div id="root"></div>
<script type="module">
const status = document.getElementById('status');
const root = document.getElementById('root');
async function start() {
  try {
    const module = await import('/hmng-runtime.js');
    const api = window.HummingOSStandalone || module.HummingOSStandalone || module.default || module;
    if (!api || typeof api.launch !== 'function') throw new Error('The runtime bundle does not export HummingOSStandalone.launch');
    status.remove();
    root.classList.add('active');
    await api.launch({ url: '/__app.hmng', container: root, title: document.title });
  } catch (error) {
    status.textContent = 'HMNG preview failed: ' + (error && error.message ? error.message : String(error));
    console.error(error);
  }
}
if (${hasRuntime ? 'true' : 'false'}) start();
</script>
</body>
</html>`;
}

export async function startPreviewServer(packageBytes: Uint8Array, title: string, options: PreviewServerOptions = {}): Promise<PreviewServer> {
  const port = options.port ?? 4173;
  const host = options.host ?? '127.0.0.1';
  const runtimePath = findRuntimeBundle();
  const server = http.createServer((request, response) => {
    const url = new URL(request.url || '/', `http://${host}:${port}`);
    if (url.pathname === '/') {
      const html = harnessHtml(Boolean(runtimePath), title);
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      response.end(html);
      return;
    }
    if (url.pathname === '/__app.hmng') {
      response.writeHead(200, { 'content-type': 'application/x-hummingos-package', 'content-length': packageBytes.byteLength, 'cache-control': 'no-store' });
      response.end(Buffer.from(packageBytes));
      return;
    }
    if (url.pathname === '/hmng-runtime.js') {
      if (!runtimePath) {
        response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        response.end('HMNG runtime bundle is not built. Run "pnpm build" first.');
        return;
      }
      response.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' });
      response.end(fs.readFileSync(runtimePath));
      return;
    }
    if (url.pathname === '/favicon.ico') {
      response.writeHead(204);
      response.end();
      return;
    }
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  });

  await new Promise<void>((resolve, reject) => {
    const onError = (error: NodeJS.ErrnoException) => {
      server.off('listening', onListening);
      if (error.code === 'EADDRINUSE') reject(new Error(`Port ${port} is already in use. Choose another port with --port.`));
      else reject(error);
    };
    const onListening = () => {
      server.off('error', onError);
      resolve();
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });

  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  const url = `http://${host === '0.0.0.0' ? 'localhost' : host}:${actualPort}/`;
  options.log?.(url);
  return {
    url,
    port: actualPort,
    hasRuntime: Boolean(runtimePath),
    close: () => new Promise<void>(resolve => server.close(() => resolve()))
  };
}

export async function runProject(target: string, options: PreviewServerOptions & { log?: (message: string) => void } = {}): Promise<PreviewServer> {
  const resolved = path.resolve(target);
  if (!fs.existsSync(resolved)) throw new Error(`Path was not found: ${resolved}`);
  let packageBytes: Uint8Array;
  let title = 'HMNG Application';
  if (fs.statSync(resolved).isDirectory()) {
    const report = await buildProject(resolved, { log: options.log });
    packageBytes = new Uint8Array(fs.readFileSync(report.outFile));
    title = report.name;
  } else {
    packageBytes = new Uint8Array(fs.readFileSync(resolved));
    title = path.basename(resolved, path.extname(resolved));
  }
  return startPreviewServer(packageBytes, title, options);
}
