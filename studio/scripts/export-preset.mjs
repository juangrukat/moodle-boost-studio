import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const studioRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(studioRoot, '..');

const args = process.argv.slice(2);
const exportAll = args.includes('--all');
const customPairs =
  !exportAll && args.length >= 2
    ? [[args[0], args[1]]]
    : [
        ['canvas-lms', 'studio_canvas'],
        ['talentlms', 'studio_talent'],
        ['softr', 'studio_softr'],
        ['learndash', 'studio_learndash'],
      ];

const server = await createServer({
  root: studioRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { STARTER_PRESETS } = await server.ssrLoadModule('/src/schema/presets.ts');
  const { DEFAULT_CONFIG } = await server.ssrLoadModule('/src/schema/themeConfig.ts');
  const { generatePluginFiles } = await server.ssrLoadModule('/src/exporter/pluginGenerator.ts');
  const { runPreflightChecks } = await server.ssrLoadModule('/src/exporter/preflight.ts');

  const pairs = exportAll
    ? STARTER_PRESETS.map((p) => [p.id, `studio_${p.id.replace(/[^a-z0-9]/g, '_')}`])
    : customPairs;

  const distDir = path.join(repoRoot, 'dist');
  fs.mkdirSync(distDir, { recursive: true });

  for (const [presetId, slug] of pairs) {
    const preset = STARTER_PRESETS.find((p) => p.id === presetId);
    if (!preset) throw new Error(`Unknown preset: ${presetId}`);

    const config = preset.build({
      ...DEFAULT_CONFIG.meta,
      slug,
      displayName: preset.name,
    });

    const checks = runPreflightChecks(config);
    const failures = checks.filter((c) => c.status === 'fail');
    if (failures.length > 0) {
      throw new Error(`Pre-flight failed for ${presetId}: ${JSON.stringify(failures)}`);
    }

    const files = generatePluginFiles(config);
    const zip = new JSZip();
    for (const f of files) {
      if (f.encoding === 'base64') {
        zip.file(f.path, f.content, { base64: true });
      } else {
        zip.file(f.path, f.content);
      }
    }

    const outPath = path.join(distDir, `theme_${slug}.zip`);
    fs.writeFileSync(outPath, await zip.generateAsync({ type: 'nodebuffer' }));
    console.log(`Exported ${presetId} -> ${outPath} (${files.length} files)`);
  }
} finally {
  await server.close();
}
