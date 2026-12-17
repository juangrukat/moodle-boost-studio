import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { DEFAULT_CONFIG, mergeWithDefaults, ThemeConfig } from '../schema/themeConfig';
import { generatePluginFiles } from './pluginGenerator';
import { runPreflightChecks } from './preflight';

export interface CliExportResult {
  ok: boolean;
  outputPath?: string;
  fileCount: number;
  checks: ReturnType<typeof runPreflightChecks>;
  usedConfigFile: boolean;
}

export async function runCliExport(repoRoot: string): Promise<CliExportResult> {
  const configPath = path.join(repoRoot, 'config', 'theme-config.json');
  let usedConfigFile = false;
  let config: ThemeConfig = mergeWithDefaults(DEFAULT_CONFIG);

  if (fs.existsSync(configPath)) {
    const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8')) as Partial<ThemeConfig>;
    config = mergeWithDefaults(parsed);
    usedConfigFile = true;
  }

  const checks = runPreflightChecks(config);
  const failed = checks.filter((c) => c.status === 'fail');
  if (failed.length > 0) {
    return { ok: false, fileCount: 0, checks, usedConfigFile };
  }

  const files = generatePluginFiles(config);
  const zip = new JSZip();
  for (const file of files) {
    if (file.encoding === 'base64') {
      zip.file(file.path, file.content, { base64: true });
    } else {
      zip.file(file.path, file.content);
    }
  }

  const distDir = path.join(repoRoot, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, `theme_${config.meta.slug}.zip`);
  const buf = await zip.generateAsync({ type: 'nodebuffer' });
  fs.writeFileSync(outPath, buf);

  return {
    ok: true,
    outputPath: outPath,
    fileCount: files.length,
    checks,
    usedConfigFile,
  };
}
