import type { BuildReport } from './adapters/types';
import type { InspectionReport } from '@hummingos/hmng-packager';

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatBuildReport(report: BuildReport): string {
  const lines: string[] = [];
  lines.push('HMNG build report');
  lines.push(`  Application    ${report.name} (${report.id}) v${report.version}`);
  lines.push(`  Output         ${report.outFile}`);
  lines.push(`  Package size   ${formatBytes(report.packageSize)} (${report.packageSize} bytes)`);
  lines.push(`  Content size   ${formatBytes(report.totalUncompressedSize)}`);
  lines.push(`  Languages      ${report.languages.length ? report.languages.join(', ') : 'none'}`);
  lines.push(`  Adapters       ${report.adapters.length ? report.adapters.map(adapter => `${adapter.id} (${adapter.durationMs} ms)`).join(', ') : 'none'}`);
  lines.push(`  Targets        ${report.targets.join(', ')}`);
  lines.push(`  Runtimes       ${report.runtimes.join(', ')}`);
  const libs = report.dependencies.map(dep => `${dep.name}${dep.version ? ` ${dep.version}` : ''}${dep.shared ? ' (shared)' : ''}`);
  lines.push(`  Bundled libs   ${libs.length ? libs.join(', ') : 'none'}`);
  if (Object.keys(report.imports).length) {
    lines.push(`  Imports        ${Object.entries(report.imports).map(([name, target]) => `${name} -> ${target}`).join(', ')}`);
  }
  lines.push(`  Compatibility  format v${report.compatibility.formatVersion} · minRuntime ${report.compatibility.minRuntime}`);
  const wasm = Object.entries(report.compatibility.wasm).filter(([, enabled]) => enabled).map(([name]) => name);
  lines.push(`  Wasm features  ${wasm.length ? wasm.join(', ') : 'none'}`);
  lines.push(`  Modules        ${report.modules.length} modules · ${report.files.length} files`);
  lines.push(`  Warnings       ${report.warnings.length ? report.warnings.join(' | ') : 'none'}`);
  lines.push(`  Build time     ${report.buildTimeMs} ms`);
  return lines.join('\n');
}

export function formatInspection(report: InspectionReport): string {
  const lines: string[] = [];
  const manifest = report.manifest;
  lines.push('HMNG package inspection');
  lines.push(`  Application    ${manifest.name} (${manifest.id}) v${manifest.version}`);
  if (manifest.description) lines.push(`  Description    ${manifest.description}`);
  if (manifest.author) lines.push(`  Author         ${manifest.author}`);
  if (manifest.license) lines.push(`  License        ${manifest.license}`);
  lines.push(`  Entry          ${JSON.stringify(manifest.entry)}`);
  lines.push(`  Runtimes       ${manifest.runtimes.join(', ')}`);
  lines.push(`  Permissions    ${manifest.permissions.length ? manifest.permissions.join(', ') : 'none'}`);
  lines.push(`  Compatibility  format v${manifest.formatVersion} · minRuntime ${report.compatibility.minRuntime}`);
  const wasm = Object.entries(report.runtimeSummary.wasmFeatures).filter(([, enabled]) => enabled).map(([name]) => name);
  lines.push(`  Wasm features  ${wasm.length ? wasm.join(', ') : 'none'}`);
  lines.push(`  Signature      ${report.signed ? `signed by ${report.publisher ?? 'unknown publisher'} (${report.keyId ?? 'no key id'})${report.signatureValid ? '' : ' (not verified)'}` : 'unsigned'}`);
  lines.push(`  Size           ${formatBytes(report.packageSize)} package · ${formatBytes(report.totalSize)} content · ${report.entryCount} entries`);
  lines.push('  Modules');
  for (const module of report.modules) {
    lines.push(`    ${module.type.padEnd(12)} ${module.path}${module.language ? `  [${module.language}]` : ''}${module.entry ? '  (entry)' : ''}`);
  }
  if (report.assets.length) {
    lines.push('  Assets');
    for (const asset of report.assets) lines.push(`    ${asset.mediaType.padEnd(18)} ${asset.path}${asset.size !== undefined ? `  ${formatBytes(asset.size)}` : ''}`);
  }
  if (report.warnings.length) lines.push(`  Warnings       ${report.warnings.join(' | ')}`);
  return lines.join('\n');
}
