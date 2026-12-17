import React from 'react';
import {
  ActivityIconShape,
  CourseSectionStyle,
  DarkModeTokens,
  DEFAULT_TOKENS,
  FooterStyle,
  HeadingsFontKey,
  LayoutStylesConfig,
  LoginStyle,
  SecondaryNavStyle,
  ThemeConfig,
  ThemeTokens,
  WEBFONT_CATALOG,
} from '../schema/themeConfig';
import { STARTER_PRESETS } from '../schema/presets';
import { bsColorContrast, getContrastRatio, wcagGrade } from '../preview/colorMath';

interface VisualPanelProps {
  config: ThemeConfig;
  onUpdateToken: <K extends keyof ThemeTokens>(key: K, value: ThemeTokens[K]) => void;
  onUpdateDarkToken: <K extends keyof DarkModeTokens>(
    key: K,
    value: DarkModeTokens[K],
  ) => void;
  onUpdateLayoutStyle: <K extends keyof LayoutStylesConfig>(
    key: K,
    value: LayoutStylesConfig[K],
  ) => void;
  onApplyPreset: (presetId: string) => void;
  onHarmonizePalette: () => void;
  onUpdatePostScss: (value: string) => void;
  onResetTokens: () => void;
}

const ColorField: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ label, value, onChange }) => (
  <label className="color-field">
    <span>{label}</span>
    <div className="color-input-wrap">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
      <input
        type="text"
        className="text-input mono compact"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  </label>
);

export const VisualPanel: React.FC<VisualPanelProps> = ({
  config,
  onUpdateToken,
  onUpdateDarkToken,
  onUpdateLayoutStyle,
  onApplyPreset,
  onHarmonizePalette,
  onUpdatePostScss,
  onResetTokens,
}) => {
  const t = config.tokens;
  const d = config.darkTokens;
  const ls = config.layoutStyles;

  const contrastBadges = [
    {
      label: 'Primary btn',
      ratio: getContrastRatio(bsColorContrast(t.primary), t.primary),
    },
    { label: 'Navbar text', ratio: getContrastRatio(t.navbarColor, t.navbarBg) },
    { label: 'Body text', ratio: getContrastRatio(t.bodyColor, t.bodyBg) },
    { label: 'Links', ratio: getContrastRatio(t.linkColor, t.cardBg) },
    { label: 'Dark text', ratio: getContrastRatio(d.bodyColorDark, d.bodyBgDark) },
    { label: 'Dark links', ratio: getContrastRatio(d.linkColorDark, d.cardBgDark) },
  ];

  return (
    <div className="panel-stack">
      <div className="panel-section">
        <div className="group-title">Starter Presets</div>
        <div className="template-list">
          {STARTER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="template-chip"
              title={preset.description}
              onClick={() => onApplyPreset(preset.id)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-header-row">
          <span className="group-title">Live WCAG Contrast Check (Surface-Aware)</span>
          <button
            type="button"
            className="btn-secondary"
            title="Derive a harmonious, WCAG-verified Light + Dark palette from your current $primary color"
            onClick={onHarmonizePalette}
          >
            Auto-Harmonize from $primary
          </button>
        </div>
        <div className="contrast-grid">
          {contrastBadges.map((b) => {
            const grade = wcagGrade(b.ratio);
            const cls =
              grade === 'AAA' || grade === 'AA'
                ? 'contrast-pass'
                : grade === 'AA-Large'
                  ? 'contrast-warn'
                  : 'contrast-fail';
            return (
              <div key={b.label} className={`contrast-pill ${cls}`}>
                <span>{b.label}</span>
                <strong>
                  {b.ratio.toFixed(1)}:1 {grade}
                </strong>
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Layout &amp; Style Variants</div>
        <div className="field-grid">
          <label className="stacked-field">
            <span>Login page style</span>
            <select
              className="text-input"
              value={ls.loginStyle}
              onChange={(e) => onUpdateLayoutStyle('loginStyle', e.target.value as LoginStyle)}
            >
              <option value="centered">Centered Card</option>
              <option value="split">Split-Screen</option>
              <option value="glass">Frosted Glass</option>
            </select>
          </label>
          <label className="stacked-field">
            <span>Course section style</span>
            <select
              className="text-input"
              value={ls.courseSectionStyle}
              onChange={(e) =>
                onUpdateLayoutStyle('courseSectionStyle', e.target.value as CourseSectionStyle)
              }
            >
              <option value="default">Boost Default</option>
              <option value="cards">Elevated Cards</option>
              <option value="accent-border">Left Accent Border</option>
              <option value="compact">Compact Dense List</option>
            </select>
          </label>
          <label className="stacked-field">
            <span>Activity icon shape</span>
            <select
              className="text-input"
              value={ls.activityIconShape}
              onChange={(e) =>
                onUpdateLayoutStyle('activityIconShape', e.target.value as ActivityIconShape)
              }
            >
              <option value="rounded">Rounded Square</option>
              <option value="circle">Circle / Pill</option>
              <option value="square">Sharp Square</option>
              <option value="subtle">Subtle Outline</option>
            </select>
          </label>
          <label className="stacked-field">
            <span>Secondary nav style</span>
            <select
              className="text-input"
              value={ls.secondaryNavStyle}
              onChange={(e) =>
                onUpdateLayoutStyle('secondaryNavStyle', e.target.value as SecondaryNavStyle)
              }
            >
              <option value="tabs">Underline Tabs</option>
              <option value="pills">Soft Pills</option>
            </select>
          </label>
          <label className="stacked-field">
            <span>Footer style</span>
            <select
              className="text-input"
              value={ls.footerStyle}
              onChange={(e) => onUpdateLayoutStyle('footerStyle', e.target.value as FooterStyle)}
            >
              <option value="minimal">Minimal Bar</option>
              <option value="columns">Tinted Full Footer</option>
            </select>
          </label>
          <label className="checkbox-field" style={{ alignSelf: 'end', paddingBottom: 6 }}>
            <input
              type="checkbox"
              checked={ls.showBreadcrumbs}
              onChange={(e) => onUpdateLayoutStyle('showBreadcrumbs', e.target.checked)}
            />
            <span>Show breadcrumbs</span>
          </label>
        </div>
      </div>

      <div className="panel-header-row">
        <span className="section-label">Bootstrap 5 &amp; Boost Tokens</span>
        <button type="button" className="btn-ghost" onClick={onResetTokens}>
          Reset all tokens
        </button>
      </div>

      <div className="panel-section">
        <div className="group-title">Brand &amp; Semantic Colors</div>
        <div className="field-grid">
          <ColorField label="$primary" value={t.primary} onChange={(v) => onUpdateToken('primary', v)} />
          <ColorField label="$secondary" value={t.secondary} onChange={(v) => onUpdateToken('secondary', v)} />
          <ColorField label="$success" value={t.success} onChange={(v) => onUpdateToken('success', v)} />
          <ColorField label="$info" value={t.info} onChange={(v) => onUpdateToken('info', v)} />
          <ColorField label="$warning" value={t.warning} onChange={(v) => onUpdateToken('warning', v)} />
          <ColorField label="$danger" value={t.danger} onChange={(v) => onUpdateToken('danger', v)} />
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Surfaces, Navbar &amp; Login</div>
        <div className="field-grid">
          <ColorField label="$body-bg" value={t.bodyBg} onChange={(v) => onUpdateToken('bodyBg', v)} />
          <ColorField label="$body-color" value={t.bodyColor} onChange={(v) => onUpdateToken('bodyColor', v)} />
          <ColorField label="$link-color" value={t.linkColor} onChange={(v) => onUpdateToken('linkColor', v)} />
          <ColorField label="Navbar bg" value={t.navbarBg} onChange={(v) => onUpdateToken('navbarBg', v)} />
          <ColorField label="Navbar text" value={t.navbarColor} onChange={(v) => onUpdateToken('navbarColor', v)} />
          <ColorField label="$drawer-bg" value={t.drawerBg} onChange={(v) => onUpdateToken('drawerBg', v)} />
          <ColorField label="Login / Hero bg" value={t.loginBg} onChange={(v) => onUpdateToken('loginBg', v)} />
          <ColorField label="Header banner bg" value={t.headerBannerBg} onChange={(v) => onUpdateToken('headerBannerBg', v)} />
        </div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={t.navbarShadow}
            onChange={(e) => onUpdateToken('navbarShadow', e.target.checked)}
          />
          <span>Navbar drop shadow</span>
        </label>
      </div>

      <div className="panel-section">
        <div className="group-title">Dark Mode Palette (Moodle 5+ / BS5.3)</div>
        <div className="field-grid">
          <ColorField label="$body-bg-dark" value={d.bodyBgDark} onChange={(v) => onUpdateDarkToken('bodyBgDark', v)} />
          <ColorField label="$body-color-dark" value={d.bodyColorDark} onChange={(v) => onUpdateDarkToken('bodyColorDark', v)} />
          <ColorField label="$link-color-dark" value={d.linkColorDark} onChange={(v) => onUpdateDarkToken('linkColorDark', v)} />
          <ColorField label="$border-color-dark" value={d.borderColorDark} onChange={(v) => onUpdateDarkToken('borderColorDark', v)} />
          <ColorField label="Dark navbar bg" value={d.navbarBgDark} onChange={(v) => onUpdateDarkToken('navbarBgDark', v)} />
          <ColorField label="Dark navbar text" value={d.navbarColorDark} onChange={(v) => onUpdateDarkToken('navbarColorDark', v)} />
          <ColorField label="Dark drawer bg" value={d.drawerBgDark} onChange={(v) => onUpdateDarkToken('drawerBgDark', v)} />
          <ColorField label="Dark card bg" value={d.cardBgDark} onChange={(v) => onUpdateDarkToken('cardBgDark', v)} />
          <ColorField label="Dark card border" value={d.cardBorderColorDark} onChange={(v) => onUpdateDarkToken('cardBorderColorDark', v)} />
          <ColorField label="Dark login bg" value={d.loginBgDark} onChange={(v) => onUpdateDarkToken('loginBgDark', v)} />
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Components: Cards, Buttons &amp; Inputs (BS5)</div>
        <div className="field-grid">
          <ColorField label="$card-bg" value={t.cardBg} onChange={(v) => onUpdateToken('cardBg', v)} />
          <ColorField label="$card-border-color" value={t.cardBorderColor} onChange={(v) => onUpdateToken('cardBorderColor', v)} />
          <ColorField label="$input-border-color" value={t.inputBorderColor} onChange={(v) => onUpdateToken('inputBorderColor', v)} />
          <label className="stacked-field">
            <span>$input-border-radius</span>
            <input
              type="text"
              className="text-input mono"
              value={t.inputBorderRadius}
              onChange={(e) => onUpdateToken('inputBorderRadius', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$btn-border-radius</span>
            <input
              type="text"
              className="text-input mono"
              value={t.btnBorderRadius}
              onChange={(e) => onUpdateToken('btnBorderRadius', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$btn-font-weight</span>
            <input
              type="number"
              min={300}
              max={800}
              step={100}
              className="text-input mono"
              value={t.btnFontWeight}
              onChange={(e) =>
                onUpdateToken('btnFontWeight', Number(e.target.value) || DEFAULT_TOKENS.btnFontWeight)
              }
            />
          </label>
          <ColorField label="$table-striped-bg" value={t.tableStripedBg} onChange={(v) => onUpdateToken('tableStripedBg', v)} />
          <ColorField label="$table-hover-bg" value={t.tableHoverBg} onChange={(v) => onUpdateToken('tableHoverBg', v)} />
          <ColorField label="$table-border-color" value={t.tableBorderColor} onChange={(v) => onUpdateToken('tableBorderColor', v)} />
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Overlays: Modals, Dropdowns, Popovers &amp; Tooltips</div>
        <div className="field-grid">
          <ColorField label="$modal-content-bg" value={t.modalBg} onChange={(v) => onUpdateToken('modalBg', v)} />
          <label className="stacked-field">
            <span>$modal-content-border-radius</span>
            <input
              type="text"
              className="text-input mono"
              value={t.modalBorderRadius}
              onChange={(e) => onUpdateToken('modalBorderRadius', e.target.value)}
            />
          </label>
          <ColorField label="$dropdown-bg" value={t.dropdownBg} onChange={(v) => onUpdateToken('dropdownBg', v)} />
          <ColorField label="$dropdown-link-hover-bg" value={t.dropdownHoverBg} onChange={(v) => onUpdateToken('dropdownHoverBg', v)} />
          <ColorField label="$popover-bg" value={t.popoverBg} onChange={(v) => onUpdateToken('popoverBg', v)} />
          <ColorField label="$tooltip-bg" value={t.tooltipBg} onChange={(v) => onUpdateToken('tooltipBg', v)} />
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Activity Icon Purpose Colors (Moodle 5+)</div>
        <div className="field-grid">
          <ColorField
            label="Assessment"
            value={t.activityAssessmentBg}
            onChange={(v) => onUpdateToken('activityAssessmentBg', v)}
          />
          <ColorField
            label="Collaboration"
            value={t.activityCollaborationBg}
            onChange={(v) => onUpdateToken('activityCollaborationBg', v)}
          />
          <ColorField
            label="Communication"
            value={t.activityCommunicationBg}
            onChange={(v) => onUpdateToken('activityCommunicationBg', v)}
          />
          <ColorField
            label="Content"
            value={t.activityContentBg}
            onChange={(v) => onUpdateToken('activityContentBg', v)}
          />
          <ColorField
            label="Administration"
            value={t.activityAdministrationBg}
            onChange={(v) => onUpdateToken('activityAdministrationBg', v)}
          />
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Typography, Spacing &amp; Focus Ring</div>
        <div className="field-grid">
          <label className="stacked-field">
            <span>Headings font ($headings-font-family)</span>
            <select
              className="text-input"
              value={t.headingsFont}
              onChange={(e) => onUpdateToken('headingsFont', e.target.value as HeadingsFontKey)}
            >
              <option value="inherit">Inherit body font</option>
              {(Object.keys(WEBFONT_CATALOG) as Array<keyof typeof WEBFONT_CATALOG>).map((k) => (
                <option key={k} value={k}>
                  {WEBFONT_CATALOG[k].label}
                </option>
              ))}
            </select>
          </label>
          <label className="stacked-field">
            <span>Spacing density ($spacer)</span>
            <select
              className="text-input"
              value={t.spacer}
              onChange={(e) => onUpdateToken('spacer', e.target.value)}
            >
              <option value="0.75rem">Compact (0.75rem)</option>
              <option value="1rem">Default (1rem)</option>
              <option value="1.25rem">Airy (1.25rem)</option>
            </select>
          </label>
        </div>
        <label className="stacked-field">
          <span>$font-family-sans-serif</span>
          <input
            type="text"
            className="text-input mono"
            value={t.fontFamily}
            onChange={(e) => onUpdateToken('fontFamily', e.target.value)}
          />
        </label>
        <label className="stacked-field">
          <span>$font-family-monospace</span>
          <input
            type="text"
            className="text-input mono"
            value={t.fontFamilyMonospace}
            onChange={(e) => onUpdateToken('fontFamilyMonospace', e.target.value)}
          />
        </label>
        <div className="field-grid">
          <label className="stacked-field">
            <span>$font-size-base</span>
            <input
              type="text"
              className="text-input mono"
              value={t.fontSizeBase}
              onChange={(e) => onUpdateToken('fontSizeBase', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$line-height-base</span>
            <input
              type="number"
              min={1.1}
              max={2.2}
              step={0.1}
              className="text-input mono"
              value={t.lineHeightBase}
              onChange={(e) =>
                onUpdateToken('lineHeightBase', Number(e.target.value) || DEFAULT_TOKENS.lineHeightBase)
              }
            />
          </label>
          <ColorField label="Focus ring color" value={t.focusRingColor} onChange={(v) => onUpdateToken('focusRingColor', v)} />
          <ColorField label="Course index active bg" value={t.courseIndexActiveBg} onChange={(v) => onUpdateToken('courseIndexActiveBg', v)} />
          <label className="stacked-field">
            <span>$focus-ring-width</span>
            <input
              type="text"
              className="text-input mono"
              value={t.focusRingWidth}
              onChange={(e) => onUpdateToken('focusRingWidth', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$headings-font-weight</span>
            <input
              type="number"
              min={300}
              max={900}
              step={100}
              className="text-input mono"
              value={t.headingsFontWeight}
              onChange={(e) =>
                onUpdateToken('headingsFontWeight', Number(e.target.value) || DEFAULT_TOKENS.headingsFontWeight)
              }
            />
          </label>
          <label className="stacked-field">
            <span>$border-radius</span>
            <input
              type="text"
              className="text-input mono"
              value={t.borderRadius}
              onChange={(e) => onUpdateToken('borderRadius', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$card-border-radius</span>
            <input
              type="text"
              className="text-input mono"
              value={t.cardBorderRadius}
              onChange={(e) => onUpdateToken('cardBorderRadius', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$course-content-maxwidth</span>
            <input
              type="text"
              className="text-input mono"
              value={t.courseContentMaxWidth}
              onChange={(e) => onUpdateToken('courseContentMaxWidth', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$navbar-height</span>
            <input
              type="text"
              className="text-input mono"
              value={t.navbarHeight}
              onChange={(e) => onUpdateToken('navbarHeight', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$drawer-left-width</span>
            <input
              type="text"
              className="text-input mono"
              value={t.drawerLeftWidth}
              onChange={(e) => onUpdateToken('drawerLeftWidth', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>$drawer-right-width</span>
            <input
              type="text"
              className="text-input mono"
              value={t.drawerRightWidth}
              onChange={(e) => onUpdateToken('drawerRightWidth', e.target.value)}
            />
          </label>
        </div>

        <div className="toggle-row">
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={t.enableRounded}
              onChange={(e) => onUpdateToken('enableRounded', e.target.checked)}
            />
            <span>$enable-rounded</span>
          </label>
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={t.enableShadows}
              onChange={(e) => onUpdateToken('enableShadows', e.target.checked)}
            />
            <span>$enable-shadows</span>
          </label>
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Raw Post SCSS / CSS (scss/post.scss)</div>
        <textarea
          className="code-editor short"
          spellCheck={false}
          placeholder="/* Appended after Bootstrap 5 & Boost compilation */"
          value={config.postScss}
          onChange={(e) => onUpdatePostScss(e.target.value)}
        />
      </div>
    </div>
  );
};
