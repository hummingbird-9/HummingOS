import fs from 'node:fs';
import path from 'node:path';
import { inspectPackage, validatePackage, HmngError } from '@hummingos/hmng-packager';
import { buildProject, HMNGC_VERSION } from './build';
import { formatBuildReport, formatInspection } from './report';
import { createProject, TEMPLATE_NAMES } from './templates';
import { runProject } from './run';

const HELP = `hmngc ${HMNGC_VERSION} — HMNG compiler and packager

Usage:
  hmngc create [name] [--template html|react|svelte|webcomponents|typescript|wasm|wasmgc|hmng] [--dir <path>]
  hmngc build [dir] [--out <file.hmng>] [--minify] [--no-minify] [--report <file.json>]
  hmngc package [dir] [--out <file.hmng>]
  hmngc optimize [dir] [--out <file.hmng>]
  hmngc validate <file.hmng>
  hmngc inspect <file.hmng> [--json]
  hmngc run <dir|file.hmng> [--port 4173]
  hmngc version
  hmngc help

The project directory contains hmng.config.json, package.json, index.html and sources.
"hmngc build" compiles sources with the matching adapters and writes one .hmng file.`;

interface ParsedArgs {
  positional: string[];
  flags: Record<string, string | boolean>;
}

function parseArgs(args: string[]): ParsedArgs {
  const positional: string[] = [];
  const flags: Record<string, string | boolean> = {};
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = args[index + 1];
      if (key.startsWith('no-')) {
        flags[key.slice(3)] = false;
      } else if (next !== undefined && !next.startsWith('--')) {
        flags[key] = next;
        index++;
      } else {
        flags[key] = true;
      }
    } else if (arg === '-h') {
      flags.help = true;
    } else if (arg === '-v') {
      flags.version = true;
    } else {
      positional.push(arg);
    }
  }
  return { positional, flags };
}

function requirePackageFile(file: string | undefined): string {
  if (!file) throw new Error('A .hmng file path is required.');
  const resolved = path.resolve(file);
  if (!fs.existsSync(resolved)) throw new Error(`File was not found: ${resolved}`);
  return resolved;
}

async function commandCreate(args: ParsedArgs): Promise<number> {
  const name = args.positional[0] ?? 'My App';
  const template = typeof args.flags.template === 'string' ? args.flags.template : 'html';
  const dir = typeof args.flags.dir === 'string' ? args.flags.dir : undefined;
  const result = createProject({ name, template, dir });
  console.log(`Created ${result.template} project "${name}" in ${result.dir}`);
  console.log(`Application id: ${result.id}`);
  console.log(`Files: ${result.files.join(', ')}`);
  console.log('Next steps:');
  console.log(`  cd ${path.relative(process.cwd(), result.dir) || '.'}`);
  console.log('  hmngc build');
  return 0;
}

async function commandBuild(args: ParsedArgs, mode: 'build' | 'package' | 'optimize'): Promise<number> {
  const dir = path.resolve(args.positional[0] ?? '.');
  const out = typeof args.flags.out === 'string' ? args.flags.out : undefined;
  const minify = mode === 'optimize' ? true : args.flags.minify === true ? true : args.flags.minify === false ? false : undefined;
  console.log(`hmngc ${mode}: ${dir}`);
  const report = await buildProject(dir, { out, minify, log: message => console.log(`  ${message}`) });
  console.log('');
  console.log(formatBuildReport(report));
  if (typeof args.flags.report === 'string') {
    const reportPath = path.resolve(args.flags.report);
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
    console.log(`Report written to ${reportPath}`);
  }
  return 0;
}

async function commandValidate(args: ParsedArgs): Promise<number> {
  const file = requirePackageFile(args.positional[0]);
  const bytes = new Uint8Array(fs.readFileSync(file));
  const report = await validatePackage(bytes);
  if (report.valid) {
    console.log(`VALID ${path.basename(file)}`);
    console.log(`  ${report.manifest?.name} (${report.manifest?.id}) v${report.manifest?.version}`);
    console.log(`  ${report.summary?.fileCount} files · ${report.summary?.moduleCount} modules · ${report.summary?.packageSize} bytes`);
    console.log(`  runtimes: ${report.summary?.runtimes.join(', ')}`);
    console.log(`  permissions: ${report.summary?.permissions.length ? report.summary.permissions.join(', ') : 'none'}`);
    for (const warning of report.warnings) console.log(`  warning: ${warning}`);
    return 0;
  }
  console.error(`INVALID ${path.basename(file)}`);
  for (const error of report.errors) console.error(`  ${error.code}: ${error.message}`);
  return 1;
}

async function commandInspect(args: ParsedArgs): Promise<number> {
  const file = requirePackageFile(args.positional[0]);
  const bytes = new Uint8Array(fs.readFileSync(file));
  const report = await inspectPackage(bytes);
  if (args.flags.json) console.log(JSON.stringify(report, null, 2));
  else console.log(formatInspection(report));
  return 0;
}

async function commandRun(args: ParsedArgs): Promise<number> {
  const target = args.positional[0] ?? '.';
  const port = typeof args.flags.port === 'string' ? Number(args.flags.port) : 4173;
  if (!Number.isFinite(port) || port <= 0 || port > 65535) throw new Error(`Invalid port: ${String(args.flags.port)}`);
  const server = await runProject(target, { port });
  if (!server.hasRuntime) {
    console.log('Note: assets/platform/hmng-runner.js was not found. Run "pnpm build" (or "npm run build") in the HummingOS repository so the browser runtime is available.');
  }
  console.log(`HMNG preview running at ${server.url}`);
  console.log('Press Ctrl+C to stop.');
  await new Promise<void>(resolve => {
    const stop = () => {
      void server.close().then(() => resolve());
    };
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  });
  return 0;
}

export async function runCli(argv: string[]): Promise<number> {
  const [command = 'help', ...rest] = argv;
  const args = parseArgs(rest);
  if (args.flags.help || command === 'help' || command === '--help') {
    console.log(HELP);
    return 0;
  }
  if (command === 'version' || command === '--version' || args.flags.version) {
    console.log(`hmngc ${HMNGC_VERSION}`);
    console.log('HMNG format version 1');
    return 0;
  }
  switch (command) {
    case 'create':
      return commandCreate(args);
    case 'build':
    case 'package':
    case 'optimize':
      return commandBuild(args, command);
    case 'validate':
      return commandValidate(args);
    case 'inspect':
      return commandInspect(args);
    case 'run':
      return commandRun(args);
    default:
      console.error(`hmngc: unknown command "${command}".`);
      console.error(`Available commands: create, build, package, optimize, validate, inspect, run, version, help.`);
      console.error(`Templates: ${TEMPLATE_NAMES.join(', ')}`);
      return 2;
  }
}

async function main(): Promise<void> {
  try {
    const code = await runCli(process.argv.slice(2));
    process.exitCode = code;
  } catch (error) {
    if (error instanceof HmngError) console.error(`hmngc: ${error.code}: ${error.message}`);
    else console.error(`hmngc: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}

const isMain = (() => {
  try {
    return process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
  } catch {
    return true;
  }
})();

if (isMain) void main();

export { main, HELP };
