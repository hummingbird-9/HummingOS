import { z } from 'zod';
import { CATEGORIES, PERMISSIONS } from './constants';
import { packagePathError } from './paths';

const REVERSED_DOMAIN = /^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/;
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const MODULE_ID = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const HOSTNAME = /^(\*\.)?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;

const packagePath = z.string().superRefine((value, ctx) => {
  const error = packagePathError(value);
  if (error) ctx.addIssue({ code: 'custom', message: `${error}: ${value}` });
});

const entryVariantSchema = z
  .object({
    html: packagePath.optional(),
    module: packagePath.optional(),
    worker: packagePath.optional()
  })
  .loose();

const entrySchema = z
  .object({
    html: packagePath.optional(),
    module: packagePath.optional(),
    worker: packagePath.optional(),
    variant: z.record(z.string().min(1).max(40), entryVariantSchema).optional()
  })
  .loose()
  .superRefine((value, ctx) => {
    const hasMain = Boolean(value.html || value.module || value.worker);
    const hasVariant = value.variant && Object.keys(value.variant).length > 0;
    if (!hasMain && !hasVariant) {
      ctx.addIssue({ code: 'custom', message: 'entry must define html, module, worker or variant' });
    }
    if (value.variant) {
      for (const [name, variant] of Object.entries(value.variant)) {
        if (!variant.html && !variant.module && !variant.worker) {
          ctx.addIssue({ code: 'custom', message: `entry variant "${name}" must define html, module or worker` });
        }
      }
    }
  });

const runtimeName = z.string().min(1).max(40).regex(/^[a-z0-9][a-z0-9-]*$/);

export const wasmCapabilitiesSchema = z
  .object({
    gc: z.boolean().optional(),
    simd: z.boolean().optional(),
    threads: z.boolean().optional(),
    exceptions: z.boolean().optional(),
    componentModel: z.boolean().optional()
  })
  .loose();

export const manifestSchema = z
  .object({
    format: z.literal('hmng'),
    formatVersion: z.literal(1),
    id: z.string().min(3).max(128).regex(REVERSED_DOMAIN, 'id must be a reverse-DNS identifier such as com.example.myapp'),
    name: z.string().min(1).max(60),
    version: z.string().regex(SEMVER, 'version must be a semantic version such as 1.0.0'),
    description: z.string().max(200).optional(),
    author: z.string().max(80).optional(),
    license: z.string().max(40).optional(),
    homepage: z.string().max(300).regex(/^https:\/\/[^\s]+$/i, 'homepage must be an https URL').optional(),
    icon: packagePath.optional(),
    category: z.enum(CATEGORIES).optional(),
    createdAt: z.string().max(40).optional(),
    entry: entrySchema,
    runtimes: z.array(runtimeName).min(1).max(32),
    requiredRuntimes: z.array(runtimeName).max(32).optional(),
    window: z
      .object({
        width: z.number().int().min(160).max(8192).optional(),
        height: z.number().int().min(160).max(8192).optional(),
        minWidth: z.number().int().min(160).max(8192).optional(),
        minHeight: z.number().int().min(160).max(8192).optional(),
        resizable: z.boolean().optional()
      })
      .loose()
      .optional(),
    permissions: z.array(z.enum(PERMISSIONS)).max(32),
    network: z
      .object({
        allowedHosts: z.array(z.string().max(253).regex(HOSTNAME, 'allowedHosts entries must be host names or *.domain wildcards')).max(128).optional()
      })
      .loose()
      .optional(),
    capabilities: z.object({ wasm: wasmCapabilitiesSchema.optional() }).loose().optional(),
    compatibility: z.object({ minRuntime: z.string().regex(SEMVER, 'minRuntime must be a semantic version').optional() }).loose().optional(),
    imports: z.record(z.string().min(1).max(120), z.string().min(1).max(120)).optional(),
    dependencies: z
      .array(
        z
          .object({
            name: z.string().min(1).max(120),
            version: z.string().max(60).optional(),
            shared: z.boolean().optional()
          })
          .loose()
      )
      .max(256)
      .optional(),
    source: z.object({ languages: z.array(z.string().max(40)).max(64).optional(), adapters: z.array(z.string().max(60)).max(64).optional() }).loose().optional(),
    build: z
      .object({
        compiler: z.string().max(60).optional(),
        compilerVersion: z.string().max(40).optional(),
        builtAt: z.string().max(40).optional()
      })
      .loose()
      .optional(),
    signature: z.object({ path: z.literal('META-INF/signature.json') }).loose().optional(),
    update: z.object({ feed: z.string().max(300).optional(), channel: z.string().max(40).optional() }).loose().optional()
  })
  .loose()
  .superRefine((manifest, ctx) => {
    if (manifest.requiredRuntimes) {
      for (const runtime of manifest.requiredRuntimes) {
        if (!manifest.runtimes.includes(runtime)) {
          ctx.addIssue({ code: 'custom', message: `required runtime "${runtime}" must also be listed in runtimes` });
        }
      }
    }
    if (manifest.window && manifest.window.minWidth && manifest.window.width && manifest.window.minWidth > manifest.window.width) {
      ctx.addIssue({ code: 'custom', message: 'window.minWidth cannot be larger than window.width' });
    }
    if (manifest.window && manifest.window.minHeight && manifest.window.height && manifest.window.minHeight > manifest.window.height) {
      ctx.addIssue({ code: 'custom', message: 'window.minHeight cannot be larger than window.height' });
    }
    if (manifest.network?.allowedHosts && !manifest.permissions.includes('network')) {
      ctx.addIssue({ code: 'custom', message: 'network.allowedHosts is only meaningful with the "network" permission' });
    }
  });

export const moduleDescriptorSchema = z
  .object({
    id: z.string().regex(MODULE_ID, 'module id must match [a-z0-9][a-z0-9._-]{0,63}'),
    type: z.enum(['html', 'css', 'esm', 'script', 'worker', 'wasm', 'wasm-gc', 'wasmgc', 'wasm-component', 'webcomponent', 'json', 'asset', 'text']).or(z.string().min(1).max(40)),
    path: packagePath,
    language: z.string().max(40).optional(),
    entry: z.boolean().optional(),
    dependencies: z.array(z.string().max(120)).max(128).optional(),
    features: z.record(z.string().max(40), z.boolean()).optional(),
    integrity: z.string().max(120).optional()
  })
  .loose();

export const moduleIndexSchema = z
  .object({
    format: z.literal(1),
    entry: entrySchema,
    modules: z.array(moduleDescriptorSchema).max(2048),
    assets: z
      .array(
        z
          .object({
            path: packagePath,
            mediaType: z.string().min(1).max(120),
            size: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER).optional()
          })
          .loose()
      )
      .max(4096),
    packages: z.array(z.string().max(120)).max(128)
  })
  .loose();

export const integritySchema = z
  .object({
    algorithm: z.literal('sha256'),
    files: z.record(packagePath, z.object({ size: z.number().int().min(0), sha256: z.string().regex(/^[0-9a-f]{64}$/) }).loose())
  })
  .loose();

export const signatureSchema = z
  .object({
    algorithm: z.literal('Ed25519'),
    keyId: z.string().min(1).max(120),
    publicKey: z.string().regex(/^[A-Za-z0-9+/=]{40,60}$/),
    publisher: z.string().max(120).optional(),
    signedAt: z.string().max(40),
    signature: z.string().regex(/^[A-Za-z0-9+/=]{80,100}$/)
  })
  .loose();

export function formatZodIssues(issues: { path: PropertyKey[]; message: string }[]): string {
  return issues.map(issue => `${issue.path.join('.') || 'manifest'}: ${issue.message}`).join('; ');
}
