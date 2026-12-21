import { z } from 'zod';

export const HMNG_MIMETYPE = 'application/x-hummingos-package';
export const HMNG_FORMAT_VERSION = 1;
export const HMNG_RUNTIME_VERSION = '1.0.0';

export const PERMISSION_IDS = [
  'storage',
  'files.read',
  'files.write',
  'notifications',
  'clipboard.read',
  'clipboard.write',
  'downloads',
  'network',
  'windows',
  'apps',
  'account',
  'fullscreen'
] as const;

export type Permission = (typeof PERMISSION_IDS)[number];

export interface PermissionInfo {
  id: Permission;
  title: string;
  description: string;
}

export const PERMISSIONS: PermissionInfo[] = [
  { id: 'storage', title: 'App storage', description: 'Keep its own settings and files in this browser.' },
  { id: 'files.read', title: 'Read workspace files', description: 'Read files that you choose from your HummingOS workspace.' },
  { id: 'files.write', title: 'Write workspace files', description: 'Save changes to files that you choose in your HummingOS workspace.' },
  { id: 'notifications', title: 'Notifications', description: 'Show desktop notifications.' },
  { id: 'clipboard.read', title: 'Read clipboard', description: 'Read text from your clipboard when it asks.' },
  { id: 'clipboard.write', title: 'Write clipboard', description: 'Copy text to your clipboard.' },
  { id: 'downloads', title: 'Downloads', description: 'Save files to your downloads.' },
  { id: 'network', title: 'Network', description: 'Send requests to websites and online services.' },
  { id: 'windows', title: 'Windows', description: 'Open extra HummingOS windows.' },
  { id: 'apps', title: 'Applications', description: 'Start other applications and send them messages.' },
  { id: 'account', title: 'Account', description: 'See the active account name and picture.' },
  { id: 'fullscreen', title: 'Fullscreen', description: 'Use fullscreen inside its window.' }
];

export const CATEGORIES = [
  'Development',
  'Graphics',
  'Help',
  'Internet',
  'Multimedia',
  'Office',
  'System',
  'Utilities'
] as const;

export type AppCategory = (typeof CATEGORIES)[number];

export const KNOWN_RUNTIMES = [
  'html',
  'css',
  'esm',
  'javascript',
  'react',
  'svelte',
  'lit',
  'webcomponents',
  'wasm',
  'wasm-gc',
  'wasm-simd',
  'wasm-threads',
  'wasm-exceptions',
  'wasm-component',
  'worker'
] as const;

export const MODULE_TYPES = [
  'html',
  'css',
  'esm',
  'script',
  'worker',
  'wasm',
  'wasm-gc',
  'wasmgc',
  'wasm-component',
  'webcomponent',
  'json',
  'asset'
] as const;

export type ModuleType = (typeof MODULE_TYPES)[number];

export function isPermission(value: unknown): value is Permission {
  return typeof value === 'string' && (PERMISSION_IDS as readonly string[]).includes(value);
}

export function permissionInfo(id: string): PermissionInfo | null {
  return PERMISSIONS.find(item => item.id === id) || null;
}

export function isPackagePath(value: string): boolean {
  if (!value || value.length > 1024 || value.startsWith('/') || value.endsWith('/')) return false;
  if (/[\u0000-\u001f\u007f\\]/.test(value)) return false;
  if (/^[A-Za-z]:/.test(value)) return false;
  for (const segment of value.split('/')) {
    if (!segment || segment === '.' || segment === '..') return false;
    if (new TextEncoder().encode(segment).length > 255) return false;
  }
  return true;
}

const appPathSchema = z
  .string()
  .refine(value => isPackagePath(value), { message: 'Path must be a safe relative package path.' })
  .refine(value => value.startsWith('app/'), { message: 'Application paths must be under app/.' });

const entrySchema = z
  .object({
    html: appPathSchema.optional(),
    module: appPathSchema.optional(),
    worker: appPathSchema.optional(),
    variant: z
      .record(
        z.string().min(1).max(64),
        z.object({ html: appPathSchema.optional(), module: appPathSchema.optional() })
      )
      .optional()
  })
  .refine(value => Boolean(value.html || value.module || value.worker || (value.variant && Object.keys(value.variant).length)), {
    message: 'Entry must define html, module, worker or at least one variant.'
  });

export const HmngManifestSchema = z
  .object({
    format: z.literal('hmng'),
    formatVersion: z.number().int().min(1),
    id: z.string().regex(/^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/, 'Invalid application id.').min(3).max(128),
    name: z.string().min(1).max(60),
    version: z.string().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/, 'Invalid semantic version.'),
    description: z.string().max(200).optional(),
    author: z.string().max(80).optional(),
    license: z.string().max(40).optional(),
    homepage: z.string().url().optional(),
    icon: appPathSchema.optional(),
    category: z.enum(CATEGORIES).optional(),
    createdAt: z.string().optional(),
    entry: entrySchema,
    runtimes: z.array(z.string().min(1).max(48)).min(1),
    requiredRuntimes: z.array(z.string().min(1).max(48)).optional(),
    window: z
      .object({
        width: z.number().int().min(160).max(8192).optional(),
        height: z.number().int().min(160).max(8192).optional(),
        minWidth: z.number().int().min(120).max(8192).optional(),
        minHeight: z.number().int().min(120).max(8192).optional(),
        resizable: z.boolean().optional()
      })
      .optional(),
    permissions: z.array(z.enum(PERMISSION_IDS)).default([]),
    network: z
      .object({
        allowedHosts: z.array(z.string().min(1).max(253)).max(64).optional()
      })
      .optional(),
    capabilities: z
      .object({
        wasm: z
          .object({
            gc: z.boolean().optional(),
            simd: z.boolean().optional(),
            threads: z.boolean().optional(),
            exceptions: z.boolean().optional(),
            componentModel: z.boolean().optional()
          })
          .optional()
      })
      .optional(),
    compatibility: z
      .object({
        minRuntime: z.string().optional()
      })
      .optional(),
    imports: z.record(z.string().min(1).max(120), z.string().min(1).max(120)).optional(),
    dependencies: z
      .array(
        z.object({
          name: z.string().min(1).max(120),
          version: z.string().max(60).optional(),
          shared: z.boolean().optional(),
          bundled: z.boolean().optional()
        })
      )
      .optional(),
    source: z
      .object({
        languages: z.array(z.string()).optional(),
        adapters: z.array(z.string()).optional()
      })
      .optional(),
    build: z
      .object({
        compiler: z.string().optional(),
        compilerVersion: z.string().optional(),
        builtAt: z.string().optional()
      })
      .optional(),
    signature: z.object({ path: appPathSchema.or(z.literal('META-INF/signature.json')).optional() }).optional(),
    update: z.object({ feed: z.string().optional(), channel: z.string().optional() }).optional()
  })
  .catchall(z.unknown());

export type HmngManifest = z.infer<typeof HmngManifestSchema>;
export type HmngEntry = HmngManifest['entry'];
export type HmngWasmCapabilities = NonNullable<NonNullable<HmngManifest['capabilities']>['wasm']>;

export const ModuleDescriptorSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9][a-z0-9._-]{0,63}$/, 'Invalid module id.'),
    type: z.enum(MODULE_TYPES),
    path: appPathSchema,
    language: z.string().max(40).optional(),
    entry: z.boolean().optional(),
    dependencies: z.array(z.string().min(1).max(120)).optional(),
    features: z.record(z.string(), z.boolean()).optional(),
    integrity: z.string().regex(/^sha256-[0-9a-f]{64}$/).optional()
  })
  .catchall(z.unknown());

export type ModuleDescriptor = z.infer<typeof ModuleDescriptorSchema>;

export const AssetDescriptorSchema = z.object({
  path: appPathSchema,
  mediaType: z.string().min(1).max(120),
  size: z.number().int().min(0).optional()
});

export type AssetDescriptor = z.infer<typeof AssetDescriptorSchema>;

export const HmngModuleIndexSchema = z.object({
  format: z.number().int().min(1),
  entry: entrySchema,
  modules: z.array(ModuleDescriptorSchema).default([]),
  assets: z.array(AssetDescriptorSchema).default([]),
  packages: z.array(z.string().min(1)).default([])
});

export type HmngModuleIndex = z.infer<typeof HmngModuleIndexSchema>;

export const HmngIntegritySchema = z.object({
  algorithm: z.literal('sha256'),
  files: z.record(
    z.string(),
    z.object({
      size: z.number().int().min(0),
      sha256: z.string().regex(/^[0-9a-f]{64}$/)
    })
  )
});

export type HmngIntegrity = z.infer<typeof HmngIntegritySchema>;

export interface ManifestValidationResult {
  ok: boolean;
  manifest?: HmngManifest;
  errors: string[];
}

export function validateManifest(value: unknown): ManifestValidationResult {
  const parsed = HmngManifestSchema.safeParse(value);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map(issue => `${issue.path.join('.') || 'manifest'}: ${issue.message}`)
    };
  }
  const manifest = parsed.data;
  if (manifest.formatVersion > HMNG_FORMAT_VERSION) {
    return {
      ok: false,
      errors: [`Unsupported HMNG format version ${manifest.formatVersion}. This runtime supports version ${HMNG_FORMAT_VERSION}.`]
    };
  }
  const errors: string[] = [];
  const entryPaths = collectEntryPaths(manifest.entry);
  if (!entryPaths.length) errors.push('entry: no entry path found.');
  if (manifest.icon && !manifest.icon.startsWith('app/')) errors.push('icon: must be under app/.');
  if (manifest.signature?.path && !manifest.signature.path.startsWith('META-INF/')) {
    errors.push('signature.path: must be under META-INF/.');
  }
  return { ok: errors.length === 0, manifest: errors.length ? undefined : manifest, errors };
}

export function collectEntryPaths(entry: HmngEntry): string[] {
  const paths: string[] = [];
  if (entry.html) paths.push(entry.html);
  if (entry.module) paths.push(entry.module);
  if (entry.worker) paths.push(entry.worker);
  if (entry.variant) {
    for (const variant of Object.values(entry.variant)) {
      if (variant.html) paths.push(variant.html);
      if (variant.module) paths.push(variant.module);
    }
  }
  return Array.from(new Set(paths));
}

export function mediaTypeForPath(path: string): string {
  const lower = path.toLowerCase();
  const ext = lower.includes('.') ? lower.slice(lower.lastIndexOf('.')) : '';
  const map: Record<string, string> = {
    '.html': 'text/html',
    '.htm': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.cjs': 'text/javascript',
    '.json': 'application/json',
    '.map': 'application/json',
    '.wasm': 'application/wasm',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.avif': 'image/avif',
    '.bmp': 'image/bmp',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.mp3': 'audio/mpeg',
    '.ogg': 'audio/ogg',
    '.wav': 'audio/wav',
    '.m4a': 'audio/mp4',
    '.flac': 'audio/flac',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.ogv': 'video/ogg',
    '.txt': 'text/plain',
    '.md': 'text/markdown',
    '.xml': 'application/xml',
    '.csv': 'text/csv',
    '.pdf': 'application/pdf'
  };
  return map[ext] || 'application/octet-stream';
}

export function isTextMediaType(pathOrMime: string): boolean {
  const value = pathOrMime.toLowerCase();
  if (/^(text\/|application\/(json|xml|javascript|x-javascript))/.test(value)) return true;
  if (value.includes('/')) return value === 'image/svg+xml';
  const mime = mediaTypeForPath(value);
  return /^(text\/|application\/(json|xml|javascript))/.test(mime) || mime === 'image/svg+xml';
}
