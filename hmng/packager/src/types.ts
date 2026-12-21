export type Permission =
  | 'storage'
  | 'files.read'
  | 'files.write'
  | 'notifications'
  | 'clipboard.read'
  | 'clipboard.write'
  | 'downloads'
  | 'network'
  | 'windows'
  | 'apps'
  | 'account'
  | 'fullscreen';

export type Category = 'Development' | 'Graphics' | 'Help' | 'Internet' | 'Multimedia' | 'Office' | 'System' | 'Utilities';

export interface EntryVariant {
  html?: string;
  module?: string;
  worker?: string;
}

export interface HmngEntry extends EntryVariant {
  variant?: Record<string, EntryVariant>;
}

export interface WindowConfig {
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  resizable?: boolean;
}

export interface WasmCapabilities {
  gc?: boolean;
  simd?: boolean;
  threads?: boolean;
  exceptions?: boolean;
  componentModel?: boolean;
}

export interface HmngManifest {
  format: 'hmng';
  formatVersion: 1;
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  license?: string;
  homepage?: string;
  icon?: string;
  category?: Category;
  createdAt?: string;
  entry: HmngEntry;
  runtimes: string[];
  requiredRuntimes?: string[];
  window?: WindowConfig;
  permissions: Permission[];
  network?: { allowedHosts?: string[] };
  capabilities?: { wasm?: WasmCapabilities };
  compatibility?: { minRuntime?: string };
  imports?: Record<string, string>;
  dependencies?: { name: string; version?: string; shared?: boolean }[];
  source?: { languages?: string[]; adapters?: string[] };
  build?: { compiler?: string; compilerVersion?: string; builtAt?: string };
  signature?: { path: 'META-INF/signature.json' };
  update?: { feed?: string; channel?: string };
  [key: string]: unknown;
}

export interface ModuleDescriptor {
  id: string;
  type: string;
  path: string;
  language?: string;
  entry?: boolean;
  dependencies?: string[];
  features?: Record<string, boolean>;
  integrity?: string;
}

export interface AssetDescriptor {
  path: string;
  mediaType: string;
  size?: number;
}

export interface ModuleIndex {
  format: 1;
  entry: HmngEntry;
  modules: ModuleDescriptor[];
  assets: AssetDescriptor[];
  packages: string[];
}

export interface IntegrityFile {
  size: number;
  sha256: string;
}

export interface IntegrityRecord {
  algorithm: 'sha256';
  files: Record<string, IntegrityFile>;
}

export interface SignatureRecord {
  algorithm: 'Ed25519';
  keyId: string;
  publicKey: string;
  publisher?: string;
  signedAt: string;
  signature: string;
}

export interface ZipEntryInfo {
  path: string;
  method: number;
  compressedSize: number;
  uncompressedSize: number;
}

export interface ReadPackageOptions {
  limits?: Partial<import('./constants').HmngLimits>;
  skipSignature?: boolean;
}

export interface ReadPackageResult {
  manifest: HmngManifest;
  moduleIndex: ModuleIndex;
  integrity: IntegrityRecord;
  files: Record<string, Uint8Array>;
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  keyId?: string;
  warnings: string[];
  details: {
    entries: ZipEntryInfo[];
    packageSize: number;
    totalUncompressedSize: number;
    contentHash: string;
  };
}

export interface ValidationReport {
  valid: boolean;
  errors: { code: string; message: string }[];
  warnings: string[];
  manifest?: HmngManifest;
  summary?: {
    fileCount: number;
    moduleCount: number;
    assetCount: number;
    totalSize: number;
    packageSize: number;
    runtimes: string[];
    requiredRuntimes: string[];
    permissions: string[];
  };
}

export interface InspectionReport {
  manifest: HmngManifest;
  files: { path: string; size: number; compressedSize: number; type: string }[];
  modules: ModuleDescriptor[];
  assets: AssetDescriptor[];
  totalSize: number;
  packageSize: number;
  runtimeSummary: {
    declared: string[];
    required: string[];
    wasmFeatures: Required<WasmCapabilities>;
  };
  permissions: Permission[];
  compatibility: { minRuntime: string };
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  keyId?: string;
  entryCount: number;
  warnings: string[];
}

export interface CreatePackageInput {
  manifest: Partial<HmngManifest> & { id: string; name: string; version: string; entry: HmngEntry };
  files: Record<string, Uint8Array | string | { data: Uint8Array | string; mime?: string }>;
  modules?: ModuleDescriptor[];
  assets?: AssetDescriptor[];
  compress?: boolean;
  limits?: Partial<import('./constants').HmngLimits>;
  createdAt?: string;
}
