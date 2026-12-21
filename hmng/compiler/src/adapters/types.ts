import type { HmngConfig, PackageJsonInfo } from '../config';

export interface ModuleRecord {
  id: string;
  type: string;
  path: string;
  language?: string;
  entry?: boolean;
  dependencies?: string[];
  features?: Record<string, boolean>;
}

export interface ScriptRef {
  htmlPath: string;
  rawSrc: string;
  relPath: string;
  isModule: boolean;
  bundled: boolean;
}

export interface BuildContext {
  root: string;
  config: HmngConfig;
  packageJson: PackageJsonInfo | null;
  files: string[];
  out: Map<string, Uint8Array>;
  scripts: ScriptRef[];
  modules: ModuleRecord[];
  runtimes: Set<string>;
  imports: Record<string, string>;
  dependencies: Map<string, { name: string; version?: string; shared?: boolean }>;
  languages: Set<string>;
  capabilitiesWasm: { gc: boolean; simd: boolean; threads: boolean; exceptions: boolean; componentModel: boolean };
  warnings: string[];
  minify: boolean;
  entryModuleOut: string | null;
  log(message: string): void;
  addFile(relPath: string, data: Uint8Array | string): void;
  readFile(relPath: string): Uint8Array | null;
  addModule(module: ModuleRecord): void;
  addRuntime(runtime: string): void;
  addLanguage(language: string): void;
  addDependency(name: string, options?: { version?: string; shared?: boolean }): void;
  addWarning(message: string): void;
  hasReactSource(): boolean;
  hasSvelte(): boolean;
  hasCustomElements(): boolean;
  escapeRegExp(value: string): string;
}

export interface AdapterResult {
  warnings?: string[];
  notes?: string[];
}

export interface CompilerAdapter {
  id: string;
  name: string;
  languages: string[];
  targets?: string[];
  detect(ctx: BuildContext): boolean | Promise<boolean>;
  build(ctx: BuildContext): AdapterResult | void | Promise<AdapterResult | void>;
}

export interface AdapterReport {
  id: string;
  name: string;
  languages: string[];
  durationMs: number;
}

export interface BuildReport {
  ok: true;
  projectDir: string;
  outFile: string;
  packageSize: number;
  totalUncompressedSize: number;
  id: string;
  name: string;
  version: string;
  adapters: AdapterReport[];
  languages: string[];
  targets: string[];
  runtimes: string[];
  modules: ModuleRecord[];
  dependencies: { name: string; version?: string; shared?: boolean }[];
  imports: Record<string, string>;
  compatibility: { formatVersion: number; minRuntime: string; wasm: { gc: boolean; simd: boolean; threads: boolean; exceptions: boolean; componentModel: boolean } };
  files: { path: string; size: number }[];
  warnings: string[];
  buildTimeMs: number;
}
