import React, { useMemo, useRef, useState } from 'react';
import {
  DEFAULT_CONFIG,
  DEFAULT_TEMPLATES,
  getConfigChanges,
  mergeWithDefaults,
  ThemeConfig,
  validateSlug,
} from '../schema/themeConfig';
import { buildPluginZip, generatePluginFiles, generatePreScss } from './pluginGenerator';
import { computeLineDiff } from './diffUtil';
import { runPreflightChecks } from './preflight';

interface ExportPanelProps {
  config: ThemeConfig;
  selectedTemplate: string;
  onImportConfig: (config: ThemeConfig) => void;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  config,
  selectedTemplate,
  onImportConfig,
}) => {
  const [selectedFile, setSelectedFile] = useState<string>('');
  const [viewMode, setViewMode] = useState<'code' | 'diff'>('code');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const slugError = validateSlug(config.meta.slug);
  const changes = useMemo(() => getConfigChanges(config), [config]);
  const preflight = useMemo(() => runPreflightChecks(config), [config]);
  const hasPreflightFailure = preflight.some((c) => c.status === 'fail');

  const files = useMemo(() => {
    if (slugError) return [];
    return generatePluginFiles(config);
  }, [config, slugError]);

  const activeFile = files.find((f) => f.path === selectedFile) ?? files[0] ?? null;

  const diffBaseline = useMemo(() => {
    if (!activeFile || activeFile.encoding === 'base64') return null;
    const prefix = `${config.meta.slug}/`;
    const rel = activeFile.path.startsWith(prefix)
      ? activeFile.path.slice(prefix.length)
      : activeFile.path;

    if (rel === 'scss/pre.scss') {
      return generatePreScss({ ...DEFAULT_CONFIG, meta: config.meta });
    }
    if (rel.startsWith('templates/') && rel.endsWith('.mustache')) {
      const tplKey = rel.slice('templates/'.length, -'.mustache'.length);
      if (tplKey in DEFAULT_TEMPLATES) {
        return DEFAULT_TEMPLATES[tplKey];
      }
    }
    return null;
  }, [activeFile, config.meta]);

  const diffLines = useMemo(() => {
    if (viewMode !== 'diff' || !activeFile || diffBaseline === null) return null;
    return computeLineDiff(diffBaseline, activeFile.content);
  }, [viewMode, activeFile, diffBaseline]);

  const handleDownloadZip = async () => {
    if (slugError) return;
    const blob = await buildPluginZip(config);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `theme_${config.meta.slug}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(`Downloaded theme_${config.meta.slug}.zip (${files.length} files).`);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'theme-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Saved theme-config.json. Drop it in /config/ to version-control.');
  };

  const handleSaveToRepo = async () => {
    try {
      const res = await fetch('/api/repo-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        syncedTemplates?: number;
        error?: string;
      };
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatusMsg(
        `Saved to config/theme-config.json & synced ${data.syncedTemplates ?? 0} templates to theme/templates/.`,
      );
    } catch (err) {
      setStatusMsg(
        `Repo sync failed (dev server only): ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  };

  const handleLoadFromRepo = async () => {
    try {
      const res = await fetch('/api/repo-config');
      const data = (await res.json()) as {
        exists?: boolean;
        config?: Partial<ThemeConfig>;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      if (!data.exists || !data.config) {
        setStatusMsg('No config/theme-config.json found in repo yet. Click "Save to Repo" first.');
        return;
      }
      onImportConfig(mergeWithDefaults(data.config));
      setStatusMsg('Reloaded config/theme-config.json from repo.');
    } catch (err) {
      setStatusMsg(
        `Repo load failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  };

  const handleBuildZipToDist = async () => {
    if (slugError || hasPreflightFailure) return;
    try {
      const blob = await buildPluginZip(config);
      const buf = new Uint8Array(await blob.arrayBuffer());
      let binary = '';
      for (let i = 0; i < buf.length; i++) binary += String.fromCharCode(buf[i]);
      const zipBase64 = btoa(binary);
      const res = await fetch('/api/repo-export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: config.meta.slug, zipBase64 }),
      });
      const data = (await res.json()) as { ok?: boolean; outputPath?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setStatusMsg(`Built ${data.outputPath} directly in repo.`);
    } catch (err) {
      setStatusMsg(`Build to dist/ failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleCopyAiHandoff = async () => {
    const warnings = preflight
      .filter((c) => c.status !== 'pass')
      .map((c) => `- [${c.status.toUpperCase()}] ${c.label}: ${c.detail}`);
    const summary = [
      `# Moodle 5+ Boost Child Theme Handoff`,
      `- Component: \`theme_${config.meta.slug}\` (${config.meta.displayName})`,
      `- Active Mustache template: \`theme/templates/${selectedTemplate}.mustache\``,
      `- Config file: \`config/theme-config.json\``,
      `- Modified Mustache templates: ${[...changes.modifiedTemplates, ...changes.addedTemplates].join(', ') || 'none'}`,
      `- Modified tokens: ${changes.modifiedTokens.length} light, ${changes.modifiedDarkTokens.length} dark`,
      `- Layout styles: login=${config.layoutStyles.loginStyle}, sections=${config.layoutStyles.courseSectionStyle}, icons=${config.layoutStyles.activityIconShape}`,
      `- Pre-flight issues:`,
      warnings.length ? warnings.join('\n') : '- None (all checks passed)',
      `\nCLI build command: \`cd studio && pnpm export-plugin\``,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setStatusMsg('Copied AI handoff context to clipboard.');
    } catch {
      setStatusMsg('Clipboard access denied — copy from browser dev tools.');
    }
  };

  const handleLoadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<ThemeConfig>;
        if (!parsed.meta && !parsed.tokens && !parsed.templates) {
          throw new Error('Unrecognized theme-config.json format');
        }
        onImportConfig(mergeWithDefaults(parsed));
        setStatusMsg(`Loaded ${file.name}.`);
      } catch (err) {
        setStatusMsg(`Import failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="panel-stack">
      <div className="panel-section">
        <div className="group-title">Pre-Flight Plugin Validator</div>
        <div className="preflight-list">
          {preflight.map((item) => (
            <div key={item.id} className={`preflight-row preflight-${item.status}`}>
              <span className="preflight-icon">
                {item.status === 'pass' ? '✓' : item.status === 'warn' ? '!' : '✕'}
              </span>
              <div className="preflight-text">
                <strong>{item.label}</strong>
                <div className="small-muted">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Summary of Changes to Deploy</div>
        <ul className="summary-list">
          <li>
            <strong>Mustache overrides:</strong>{' '}
            {changes.modifiedTemplates.length + changes.addedTemplates.length} template(s)
            {changes.modifiedTemplates.length + changes.addedTemplates.length > 0 && (
              <span className="mono small-muted">
                {' '}
                ({[...changes.modifiedTemplates, ...changes.addedTemplates].join(', ')})
              </span>
            )}
          </li>
          <li>
            <strong>Modified tokens:</strong> {changes.modifiedTokens.length} light,{' '}
            {changes.modifiedDarkTokens.length} dark
          </li>
          <li>
            <strong>Bundled assets &amp; fonts:</strong>{' '}
            {changes.bundledAssets.length > 0 ? changes.bundledAssets.join(', ') : 'None'}
          </li>
          <li>
            <strong>Interactive JS features:</strong>{' '}
            {changes.enabledJsFeatures.length > 0 ? changes.enabledJsFeatures.join(', ') : 'None'}
          </li>
          <li>
            <strong>Boost config &amp; PHP extensions:</strong>{' '}
            {changes.modifiedFlags.length > 0 ? changes.modifiedFlags.join('; ') : 'Defaults'}
          </li>
        </ul>
      </div>

      <div className="panel-section">
        <div className="group-title">Prepare Plugin Package</div>
        {slugError && <div className="inline-error">{slugError}</div>}
        <div className="action-row">
          <button
            type="button"
            className="btn-primary-studio"
            disabled={Boolean(slugError) || hasPreflightFailure}
            onClick={handleDownloadZip}
          >
            Download theme_{config.meta.slug || 'plugin'}.zip
          </button>
        </div>
        <div className="action-row">
          <button type="button" className="btn-secondary" onClick={handleSaveToRepo}>
            Save to Repo
          </button>
          <button type="button" className="btn-secondary" onClick={handleLoadFromRepo}>
            Reload from Repo
          </button>
          <button
            type="button"
            className="btn-secondary"
            disabled={Boolean(slugError) || hasPreflightFailure}
            onClick={handleBuildZipToDist}
          >
            Build to dist/
          </button>
        </div>
        <div className="action-row">
          <button type="button" className="btn-secondary" onClick={handleCopyAiHandoff}>
            Copy AI Handoff
          </button>
          <button type="button" className="btn-secondary" onClick={handleDownloadJson}>
            Save JSON
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            Load JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleLoadJson}
          />
        </div>
        {statusMsg && <div className="status-note">{statusMsg}</div>}
        <div className="hint-text">
          Install in Moodle 5+: <strong>Site administration → Plugins → Install plugins</strong>,
          upload the `.zip`, then switch to your theme under <strong>Appearance → Themes</strong>.
        </div>
      </div>

      {files.length > 0 && (
        <div className="panel-section">
          <div className="panel-header-row">
            <span className="group-title">Generated Plugin Files ({files.length})</span>
            {diffBaseline !== null && (
              <div className="segmented-group">
                <button
                  type="button"
                  className={`seg-btn ${viewMode === 'code' ? 'active' : ''}`}
                  onClick={() => setViewMode('code')}
                >
                  Code
                </button>
                <button
                  type="button"
                  className={`seg-btn ${viewMode === 'diff' ? 'active' : ''}`}
                  onClick={() => setViewMode('diff')}
                >
                  Diff
                </button>
              </div>
            )}
          </div>
          <div className="template-list">
            {files.map((file) => (
              <button
                key={file.path}
                type="button"
                className={`template-chip ${activeFile?.path === file.path ? 'active' : ''}`}
                onClick={() => setSelectedFile(file.path)}
              >
                <span className="mono">{file.path}</span>
                {file.encoding === 'base64' && <span className="pill pill-custom">img</span>}
              </button>
            ))}
          </div>
          {activeFile && activeFile.encoding === 'base64' && (
            <div className="binary-preview">
              <div className="small-muted mono">{activeFile.path} (binary image asset)</div>
            </div>
          )}
          {activeFile && activeFile.encoding !== 'base64' && diffLines ? (
            <pre className="code-preview diff-view">
              {diffLines.map((line, i) => (
                <div key={i} className={`diff-line diff-${line.type}`}>
                  {line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' '} {line.text}
                </div>
              ))}
            </pre>
          ) : (
            activeFile &&
            activeFile.encoding !== 'base64' && (
              <pre className="code-preview">
                <code>{activeFile.content}</code>
              </pre>
            )
          )}
        </div>
      )}
    </div>
  );
};
