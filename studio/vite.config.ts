import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';

function readJsonBody(req: NodeJS.ReadableStream): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function repoSyncPlugin(repoRoot: string): Plugin {
  const configPath = path.join(repoRoot, 'config', 'theme-config.json');
  const templatesRoot = path.join(repoRoot, 'theme', 'templates');
  const distRoot = path.join(repoRoot, 'dist');

  return {
    name: 'moodle-boost-repo-sync',
    configureServer(server) {
      server.middlewares.use('/api/repo-config', (req, res, next) => {
        if (req.method !== 'GET') return next();
        res.setHeader('Content-Type', 'application/json');
        if (!fs.existsSync(configPath)) {
          res.end(JSON.stringify({ exists: false }));
          return;
        }
        try {
          const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
          res.end(JSON.stringify({ exists: true, config }));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });

      server.middlewares.use('/api/repo-sync', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        res.setHeader('Content-Type', 'application/json');
        try {
          const body = await readJsonBody(req);
          const config = body.config as {
            templates?: Record<string, string>;
          };
          if (!config || typeof config !== 'object') {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Missing config object' }));
            return;
          }

          fs.mkdirSync(path.dirname(configPath), { recursive: true });
          fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

          let syncedTemplates = 0;
          if (config.templates && typeof config.templates === 'object') {
            for (const [key, content] of Object.entries(config.templates)) {
              if (
                /^[a-z][a-z0-9_]*\/[a-z0-9_/-]+$/.test(key) &&
                !key.includes('..') &&
                typeof content === 'string'
              ) {
                const target = path.join(templatesRoot, `${key}.mustache`);
                fs.mkdirSync(path.dirname(target), { recursive: true });
                fs.writeFileSync(target, content, 'utf8');
                syncedTemplates++;
              }
            }
          }

          res.end(
            JSON.stringify({
              ok: true,
              configPath: 'config/theme-config.json',
              syncedTemplates,
            }),
          );
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });

      server.middlewares.use('/api/repo-export', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        res.setHeader('Content-Type', 'application/json');
        try {
          const body = await readJsonBody(req);
          const slug = String(body.slug || '');
          const zipBase64 = String(body.zipBase64 || '');
          if (!/^[a-z][a-z0-9_]*$/.test(slug) || !zipBase64) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid slug or empty zip payload' }));
            return;
          }
          fs.mkdirSync(distRoot, { recursive: true });
          const outFile = path.join(distRoot, `theme_${slug}.zip`);
          fs.writeFileSync(outFile, Buffer.from(zipBase64, 'base64'));
          res.end(JSON.stringify({ ok: true, outputPath: `dist/theme_${slug}.zip` }));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

const repoRoot = path.resolve(__dirname, '..');

export default defineConfig({
  plugins: [react(), repoSyncPlugin(repoRoot)],
  server: {
    fs: {
      // Allow importing shared Mustache templates from ../theme/templates
      allow: [repoRoot],
    },
  },
  resolve: {
    alias: {
      '@theme': path.resolve(__dirname, '../theme'),
    },
  },
});
