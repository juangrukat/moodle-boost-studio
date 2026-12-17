import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const studioRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(studioRoot, '..');

const server = await createServer({
  root: studioRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { runCliExport } = await server.ssrLoadModule('/src/exporter/cliEntry.ts');
  const result = await runCliExport(repoRoot);

  console.log(
    result.usedConfigFile
      ? 'Loaded config/theme-config.json'
      : 'No config/theme-config.json found — exporting default Moodle 5 Boost child theme',
  );

  for (const check of result.checks) {
    const icon = check.status === 'pass' ? '✓' : check.status === 'warn' ? '!' : '✕';
    console.log(`  ${icon} ${check.label}: ${check.detail}`);
  }

  if (!result.ok) {
    console.error('\nExport aborted due to pre-flight failures.');
    process.exitCode = 1;
  } else {
    console.log(`\nExported ${result.fileCount} files -> ${result.outputPath}`);
  }
} finally {
  await server.close();
}
