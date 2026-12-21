export type TemplateKind = 'html' | 'hmng' | 'react' | 'svelte' | 'webcomponent' | 'javascript' | 'typescript' | 'advanced';

export interface Dependency {
  name: string;
  version: string;
  shared?: boolean;
}

export interface StudioProject {
  localKey: string;
  savedId?: string;
  appId: string;
  name: string;
  version: string;
  description: string;
  category: string;
  icon: string;
  templateKind: TemplateKind;
  files: Record<string, string>;
  dependencies: Dependency[];
  permissions: string[];
  window: { width: number; height: number };
}

export interface StudioManifest {
  format: 'hmng';
  formatVersion: 1;
  id: string;
  name: string;
  version: string;
  description?: string;
  category?: string;
  icon?: string;
  entry: { html?: string; module?: string };
  runtimes: string[];
  requiredRuntimes?: string[];
  window: { width: number; height: number; minWidth?: number; minHeight?: number; resizable?: boolean };
  permissions: string[];
  imports?: Record<string, string>;
  dependencies?: { name: string; version: string; shared?: boolean }[];
  source?: { languages: string[]; adapters: string[] };
  build?: { compiler: string; compilerVersion: string; builtAt?: string };
  [key: string]: unknown;
}

export interface ModuleReport {
  path: string;
  type: string;
  bytes: number;
}

export interface BuildReport {
  durationMs: number;
  outputSize: number;
  modules: ModuleReport[];
  runtimes: string[];
  languages: string[];
  dependencies: string[];
  warnings: string[];
  errors: string[];
}

export interface BuildResult {
  ok: boolean;
  bytes?: Uint8Array;
  manifest?: StudioManifest;
  files: Record<string, Uint8Array>;
  report: BuildReport;
}

export interface TemplateInfo {
  kind: TemplateKind;
  title: string;
  description: string;
  language: string;
  badge: string;
}
