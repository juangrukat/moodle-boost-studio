import React, { useEffect, useMemo, useState } from 'react';
import {
  AdminSettingsConfig,
  BoostConfigFlags,
  DarkModeTokens,
  DEFAULT_CONFIG,
  DEFAULT_DARK_TOKENS,
  DEFAULT_TEMPLATES,
  DEFAULT_TOKENS,
  getConfigChanges,
  JsFeaturesConfig,
  LayoutStylesConfig,
  mergeWithDefaults,
  PhpExtensionsConfig,
  ThemeAssets,
  ThemeConfig,
  ThemeMeta,
  ThemeTokens,
  WEBFONT_CATALOG,
  WebfontKey,
} from './schema/themeConfig';
import { STARTER_PRESETS } from './schema/presets';
import { generateHarmonizedPalette } from './preview/colorMath';
import {
  buildPreviewDocument,
  ColorMode,
  PreviewPage,
} from './preview/mustacheEngine';
import { MustachePanel } from './controls/MustachePanel';
import { VisualPanel } from './controls/VisualPanel';
import { AssetsPanel } from './controls/AssetsPanel';
import { ConfigPanel } from './controls/ConfigPanel';
import { ExportPanel } from './exporter/ExportPanel';

type StudioTab = 'mustache' | 'visual' | 'assets' | 'config' | 'export';
type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_WIDTH: Record<ViewportSize, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

const STORAGE_KEY = 'moodle-boost-studio:v1';

function loadSavedConfig(): ThemeConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return mergeWithDefaults(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw) as Partial<ThemeConfig>;
    return mergeWithDefaults(parsed);
  } catch {
    return mergeWithDefaults(DEFAULT_CONFIG);
  }
}

export const App: React.FC = () => {
  const [config, setConfigRaw] = useState<ThemeConfig>(() => loadSavedConfig());
  const [past, setPast] = useState<ThemeConfig[]>([]);
  const [future, setFuture] = useState<ThemeConfig[]>([]);

  const setConfig = (updater: ThemeConfig | ((prev: ThemeConfig) => ThemeConfig)) => {
    setConfigRaw((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (next === prev) return prev;
      setPast((h) => [...h.slice(-39), prev]);
      setFuture([]);
      return next;
    });
  };

  const handleUndo = () => {
    setPast((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setConfigRaw((curr) => {
        setFuture((f) => [curr, ...f.slice(0, 39)]);
        return previous;
      });
      return h.slice(0, -1);
    });
  };

  const handleRedo = () => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setConfigRaw((curr) => {
        setPast((h) => [...h.slice(-39), curr]);
        return next;
      });
      return f.slice(1);
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-save working draft to localStorage so refreshes never lose tweaks
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota exceeded if large binary images are uploaded
    }
  }, [config]);

  const handleResetStudio = () => {
    if (!window.confirm('Reset all Mustache edits, tokens, assets, and settings to Moodle 5 Boost defaults?')) {
      return;
    }
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setConfig(mergeWithDefaults(DEFAULT_CONFIG));
    setSelectedTemplate('theme_boost/navbar');
  };

  const [activeTab, setActiveTab] = useState<StudioTab>('mustache');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('theme_boost/navbar');
  const [previewPage, setPreviewPage] = useState<PreviewPage>('course');
  const [colorMode, setColorMode] = useState<ColorMode>('light');
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [inspectMode, setInspectMode] = useState<boolean>(false);
  const [inspectNotice, setInspectNotice] = useState<string | null>(null);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (!event.data || event.data.type !== 'boost-inspect') return;
      const target = String(event.data.target || '');
      if (target.startsWith('visual:')) {
        setActiveTab('visual');
        setInspectNotice(`Inspect: jumped to Visual controls (${target.replace('visual:', '')})`);
      } else if (target) {
        setActiveTab('mustache');
        setSelectedTemplate(target);
        setInspectNotice(`Inspect: opened template ${target}.mustache`);
      }
      setInspectMode(false);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const changes = useMemo(() => getConfigChanges(config), [config]);
  const totalChanges =
    changes.modifiedTokens.length +
    changes.modifiedDarkTokens.length +
    changes.modifiedTemplates.length +
    changes.addedTemplates.length +
    changes.modifiedFlags.length +
    changes.bundledAssets.length +
    changes.enabledJsFeatures.length +
    (changes.hasPostScss ? 1 : 0);

  const preview = useMemo(
    () => buildPreviewDocument(previewPage, config, colorMode, inspectMode),
    [previewPage, config, colorMode, inspectMode],
  );

  const handleSelectTemplate = (key: string) => {
    setSelectedTemplate(key);
    if (key === 'core/loginform') {
      setPreviewPage('login');
    } else if (key === 'theme_boost/frontpage') {
      setPreviewPage('frontpage');
    } else if (key === 'core_course/coursecard') {
      setPreviewPage('dashboard');
    } else if (key === 'core_course/coursecatalog') {
      setPreviewPage('catalog');
    } else if (key === 'mod_quiz/attempt_summary') {
      setPreviewPage('activity');
    } else if (key === 'gradereport_user/user_report') {
      setPreviewPage('gradebook');
    } else if (key === 'core/modal') {
      setPreviewPage('overlays');
    } else if (previewPage === 'login') {
      setPreviewPage('course');
    }
  };

  const handleUpdateTemplate = (key: string, content: string) => {
    setConfig((prev) => ({
      ...prev,
      templates: { ...prev.templates, [key]: content },
    }));
  };

  const handleResetTemplate = (key: string) => {
    if (!(key in DEFAULT_TEMPLATES)) return;
    handleUpdateTemplate(key, DEFAULT_TEMPLATES[key]);
  };

  const handleAddTemplate = (key: string, content: string) => {
    setConfig((prev) => ({
      ...prev,
      templates: { ...prev.templates, [key]: content },
    }));
    setSelectedTemplate(key);
  };

  const handleDeleteTemplate = (key: string) => {
    setConfig((prev) => {
      const next = { ...prev.templates };
      delete next[key];
      return { ...prev, templates: next };
    });
    setSelectedTemplate('theme_boost/navbar');
  };

  const handleUpdateToken = <K extends keyof ThemeTokens>(
    key: K,
    value: ThemeTokens[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      tokens: { ...prev.tokens, [key]: value },
    }));
  };

  const handleUpdateDarkToken = <K extends keyof DarkModeTokens>(
    key: K,
    value: DarkModeTokens[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      darkTokens: { ...prev.darkTokens, [key]: value },
    }));
  };

  const handleUpdateAsset = <K extends keyof ThemeAssets>(
    key: K,
    value: ThemeAssets[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      assets: { ...prev.assets, [key]: value },
    }));
  };

  const handleSelectWebfont = (font: WebfontKey) => {
    setConfig((prev) => ({
      ...prev,
      assets: { ...prev.assets, webfont: font },
      tokens:
        font !== 'custom'
          ? { ...prev.tokens, fontFamily: WEBFONT_CATALOG[font].stack }
          : prev.tokens,
    }));
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = STARTER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setConfig((prev) => ({
      ...preset.build(prev.meta),
      templates: prev.templates,
    }));
  };

  const handleHarmonizePalette = () => {
    setConfig((prev) => {
      const palette = generateHarmonizedPalette(prev.tokens.primary);
      return {
        ...prev,
        tokens: { ...prev.tokens, ...palette.light },
        darkTokens: { ...prev.darkTokens, ...palette.dark },
      };
    });
  };

  const handleUpdateMeta = <K extends keyof ThemeMeta>(
    key: K,
    value: ThemeMeta[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      meta: { ...prev.meta, [key]: value },
    }));
  };

  const handleUpdateBoostConfig = <K extends keyof BoostConfigFlags>(
    key: K,
    value: BoostConfigFlags[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      boostConfig: { ...prev.boostConfig, [key]: value },
    }));
  };

  const handleUpdateAdminSettings = <K extends keyof AdminSettingsConfig>(
    key: K,
    value: AdminSettingsConfig[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      adminSettings: { ...prev.adminSettings, [key]: value },
      boostConfig:
        key === 'enabled'
          ? { ...prev.boostConfig, generateAdminSettings: Boolean(value) }
          : prev.boostConfig,
    }));
  };

  const handleUpdatePhpExtensions = <K extends keyof PhpExtensionsConfig>(
    key: K,
    value: PhpExtensionsConfig[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      phpExtensions: { ...prev.phpExtensions, [key]: value },
    }));
  };

  const handleUpdateJsFeature = <K extends keyof JsFeaturesConfig>(
    key: K,
    value: JsFeaturesConfig[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      jsFeatures: { ...prev.jsFeatures, [key]: value },
    }));
  };

  const handleUpdateLayoutStyle = <K extends keyof LayoutStylesConfig>(
    key: K,
    value: LayoutStylesConfig[K],
  ) => {
    setConfig((prev) => ({
      ...prev,
      layoutStyles: { ...prev.layoutStyles, [key]: value },
    }));
  };

  return (
    <div className="studio-shell">
      <aside className="studio-sidebar">
        <header className="studio-header">
          <div>
            <div className="studio-title">Moodle 5+ Boost Studio</div>
            <div className="studio-subtitle">
              Bootstrap 5 · Mustache · Child Theme Builder
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button
              type="button"
              className="btn-ghost"
              disabled={past.length === 0}
              title="Undo (Cmd/Ctrl+Z)"
              onClick={handleUndo}
            >
              ↶
            </button>
            <button
              type="button"
              className="btn-ghost"
              disabled={future.length === 0}
              title="Redo (Cmd/Ctrl+Shift+Z)"
              onClick={handleRedo}
            >
              ↷
            </button>
            {totalChanges > 0 && (
              <span className="change-badge">{totalChanges}</span>
            )}
            <button
              type="button"
              className="btn-ghost"
              title="Reset studio and clear auto-saved draft"
              onClick={handleResetStudio}
            >
              Reset
            </button>
          </div>
        </header>

        <nav className="studio-tabs five-tabs" aria-label="Studio controls">
          {(
            [
              ['mustache', 'Mustache'],
              ['visual', 'Visual'],
              ['assets', 'Assets'],
              ['config', 'Config'],
              ['export', 'Export'],
            ] as Array<[StudioTab, string]>
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              className={`studio-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="studio-panel-body">
          {activeTab === 'mustache' && (
            <MustachePanel
              config={config}
              selectedTemplate={selectedTemplate}
              onSelectTemplate={handleSelectTemplate}
              onUpdateTemplate={handleUpdateTemplate}
              onResetTemplate={handleResetTemplate}
              onAddTemplate={handleAddTemplate}
              onDeleteTemplate={handleDeleteTemplate}
            />
          )}
          {activeTab === 'visual' && (
            <VisualPanel
              config={config}
              onUpdateToken={handleUpdateToken}
              onUpdateDarkToken={handleUpdateDarkToken}
              onUpdateLayoutStyle={handleUpdateLayoutStyle}
              onApplyPreset={handleApplyPreset}
              onHarmonizePalette={handleHarmonizePalette}
              onUpdatePostScss={(value) =>
                setConfig((prev) => ({ ...prev, postScss: value }))
              }
              onResetTokens={() =>
                setConfig((prev) => ({
                  ...prev,
                  tokens: { ...DEFAULT_TOKENS },
                  darkTokens: { ...DEFAULT_DARK_TOKENS },
                }))
              }
            />
          )}
          {activeTab === 'assets' && (
            <AssetsPanel
              config={config}
              onUpdateAsset={handleUpdateAsset}
              onSelectWebfont={handleSelectWebfont}
              onUpdateJsFeature={handleUpdateJsFeature}
            />
          )}
          {activeTab === 'config' && (
            <ConfigPanel
              config={config}
              onUpdateMeta={handleUpdateMeta}
              onUpdateBoostConfig={handleUpdateBoostConfig}
              onUpdateAdminSettings={handleUpdateAdminSettings}
              onUpdatePhpExtensions={handleUpdatePhpExtensions}
            />
          )}
          {activeTab === 'export' && (
            <ExportPanel
              config={config}
              selectedTemplate={selectedTemplate}
              onImportConfig={(loaded) => {
                const merged = mergeWithDefaults(loaded);
                setConfig(merged);
                setSelectedTemplate(Object.keys(merged.templates)[0] || 'theme_boost/navbar');
              }}
            />
          )}
        </div>
      </aside>

      <main className="studio-preview-area">
        <div className="preview-toolbar">
          <div className="segmented-group">
            {(
              [
                ['frontpage', 'Frontpage'],
                ['course', 'Course'],
                ['activity', 'Activity'],
                ['catalog', 'Catalog'],
                ['gradebook', 'Grades'],
                ['dashboard', 'Dashboard'],
                ['login', 'Login'],
                ['overlays', 'Popups'],
                ['kitchensink', 'Kitchen Sink'],
              ] as Array<[PreviewPage, string]>
            ).map(([page, label]) => (
              <button
                key={page}
                type="button"
                className={`seg-btn ${previewPage === page ? 'active' : ''}`}
                onClick={() => setPreviewPage(page)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <button
              type="button"
              className={`seg-btn inspect-toggle ${inspectMode ? 'active' : ''}`}
              title="Click any element in the preview to jump to its controls or Mustache template"
              onClick={() => {
                setInspectMode((v) => !v);
                setInspectNotice(null);
              }}
            >
              {inspectMode ? 'Inspecting…' : 'Inspect'}
            </button>

            <div className="segmented-group">
              {(['light', 'dark'] as ColorMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`seg-btn ${colorMode === mode ? 'active' : ''}`}
                  onClick={() => setColorMode(mode)}
                >
                  {mode === 'light' ? 'Light' : 'Dark'}
                </button>
              ))}
            </div>

            <div className="segmented-group">
              {(['desktop', 'tablet', 'mobile'] as ViewportSize[]).map((vp) => (
                <button
                  key={vp}
                  type="button"
                  className={`seg-btn ${viewport === vp ? 'active' : ''}`}
                  onClick={() => setViewport(vp)}
                >
                  {vp === 'desktop' ? 'Desktop' : vp === 'tablet' ? '768px' : '390px'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {preview.error && (
          <div className="preview-error-banner">
            <strong>Mustache syntax error:</strong> {preview.error}
          </div>
        )}

        {(inspectMode || inspectNotice) && (
          <div className="inspect-banner">
            {inspectMode
              ? 'Inspect mode active — click any element in the preview to jump to its Mustache template or Visual controls.'
              : inspectNotice}
          </div>
        )}

        <div className="preview-stage">
          <iframe
            title="Moodle 5+ Boost Live Preview"
            className="preview-frame"
            style={{ width: VIEWPORT_WIDTH[viewport] }}
            srcDoc={preview.htmlDoc}
            sandbox="allow-scripts allow-same-origin"
          />
        </div>
      </main>
    </div>
  );
};
