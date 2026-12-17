import React, { useState } from 'react';
import {
  JsFeaturesConfig,
  ThemeAssets,
  ThemeConfig,
  WEBFONT_CATALOG,
  WebfontKey,
} from '../schema/themeConfig';
import { ICON_NAMES, renderIconSvg } from '../preview/iconPack';

interface AssetsPanelProps {
  config: ThemeConfig;
  onUpdateAsset: <K extends keyof ThemeAssets>(key: K, value: ThemeAssets[K]) => void;
  onSelectWebfont: (font: WebfontKey) => void;
  onUpdateJsFeature: <K extends keyof JsFeaturesConfig>(
    key: K,
    value: JsFeaturesConfig[K],
  ) => void;
}

const ImageUploadField: React.FC<{
  label: string;
  hint: string;
  value: string;
  onChange: (dataUrl: string) => void;
}> = ({ label, hint, value, onChange }) => {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  return (
    <div className="asset-row">
      <div className="asset-meta">
        <div className="asset-label">{label}</div>
        <div className="small-muted">{hint}</div>
      </div>
      <div className="asset-controls">
        {value && <img src={value} alt={label} className="asset-thumb" />}
        <label className="btn-secondary upload-btn">
          {value ? 'Replace' : 'Upload'}
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
        </label>
        {value && (
          <button type="button" className="btn-ghost danger-text" onClick={() => onChange('')}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

export const AssetsPanel: React.FC<AssetsPanelProps> = ({
  config,
  onUpdateAsset,
  onSelectWebfont,
  onUpdateJsFeature,
}) => {
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
  const a = config.assets;
  const js = config.jsFeatures;

  const handleCopyIcon = async (name: string) => {
    const snippet = `{{#pix}} lucide/${name}, core {{/pix}}`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedIcon(name);
      window.setTimeout(() => setCopiedIcon(null), 1500);
    } catch {
      setCopiedIcon(name);
    }
  };

  return (
    <div className="panel-stack">
      <div className="panel-section">
        <div className="group-title">Webfont (Google Fonts / Custom CSS)</div>
        <select
          className="text-input"
          value={a.webfont}
          onChange={(e) => onSelectWebfont(e.target.value as WebfontKey)}
        >
          {(Object.keys(WEBFONT_CATALOG) as Array<Exclude<WebfontKey, 'custom'>>).map((key) => (
            <option key={key} value={key}>
              {WEBFONT_CATALOG[key].label}
            </option>
          ))}
          <option value="custom">Custom CSS URL (@import)</option>
        </select>
        {a.webfont === 'custom' && (
          <label className="stacked-field">
            <span>Stylesheet URL</span>
            <input
              type="url"
              className="text-input mono"
              placeholder="https://fonts.googleapis.com/css2?family=..."
              value={a.customFontCssUrl}
              onChange={(e) => onUpdateAsset('customFontCssUrl', e.target.value)}
            />
          </label>
        )}
        <div className="hint-text">
          Selecting a font automatically updates <code>$font-family-sans-serif</code> and injects{' '}
          <code>@import</code> into <code>scss/post.scss</code>.
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Branding Images (Bundled into pix/)</div>
        <ImageUploadField
          label="Site Logo (pix/logo)"
          hint="Displayed in navbar & login header"
          value={a.logoDataUrl}
          onChange={(v) => onUpdateAsset('logoDataUrl', v)}
        />
        <ImageUploadField
          label="Compact Logo (pix/compactlogo)"
          hint="Compact navbar logo (overrides full logo in top bar)"
          value={a.compactLogoDataUrl}
          onChange={(v) => onUpdateAsset('compactLogoDataUrl', v)}
        />
        <ImageUploadField
          label="Favicon (pix/favicon)"
          hint="Browser tab icon"
          value={a.faviconDataUrl}
          onChange={(v) => onUpdateAsset('faviconDataUrl', v)}
        />
        <ImageUploadField
          label="Login Background (pix/loginbg)"
          hint="Full-bleed login page background image"
          value={a.loginBgDataUrl}
          onChange={(v) => onUpdateAsset('loginBgDataUrl', v)}
        />
        <ImageUploadField
          label="Theme Screenshot (pix/screenshot)"
          hint="Shown in Moodle Theme Selector"
          value={a.screenshotDataUrl}
          onChange={(v) => onUpdateAsset('screenshotDataUrl', v)}
        />
      </div>

      <div className="panel-section">
        <div className="group-title">Interactive JS Enhancements (amd/src/enhancements.js)</div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={js.focusMode}
            onChange={(e) => onUpdateJsFeature('focusMode', e.target.checked)}
          />
          <span>Course Focus Mode button (hides navbar &amp; drawers)</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={js.accessibilityBar}
            onChange={(e) => onUpdateJsFeature('accessibilityBar', e.target.checked)}
          />
          <span>Accessibility toolbar (A- / A / A+ font size &amp; High Contrast)</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={js.backToTop}
            onChange={(e) => onUpdateJsFeature('backToTop', e.target.checked)}
          />
          <span>Floating Back-to-top button</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={js.stickyNavbarShadow}
            onChange={(e) => onUpdateJsFeature('stickyNavbarShadow', e.target.checked)}
          />
          <span>Elevate navbar shadow on scroll</span>
        </label>
        <div className="hint-text">
          Enabled features work live in the preview pane (bottom-right) and export into{' '}
          <code>amd/src/enhancements.js</code>.
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-header-row">
          <span className="group-title">Built-in Lucide SVG Icon Pack ({ICON_NAMES.length})</span>
          {copiedIcon && <span className="status-note">Copied lucide/{copiedIcon}</span>}
        </div>
        <div className="icon-grid">
          {ICON_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              className="icon-tile"
              title={`Click to copy {{#pix}} lucide/${name}, core {{/pix}}`}
              onClick={() => handleCopyIcon(name)}
            >
              <span
                className="icon-tile-svg"
                dangerouslySetInnerHTML={{ __html: renderIconSvg(name, 16) }}
              />
              <span className="mono">{name}</span>
            </button>
          ))}
        </div>
        <div className="hint-text">
          Click any icon to copy its Mustache snippet for templates or AI prompts.
        </div>
      </div>
    </div>
  );
};
