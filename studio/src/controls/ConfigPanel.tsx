import React, { useState } from 'react';
import {
  AdminSettingsConfig,
  BoostConfigFlags,
  ExtraBlockRegionKey,
  PhpExtensionsConfig,
  PrimaryNavKey,
  ThemeConfig,
  ThemeMeta,
  validateSlug,
} from '../schema/themeConfig';

interface ConfigPanelProps {
  config: ThemeConfig;
  onUpdateMeta: <K extends keyof ThemeMeta>(key: K, value: ThemeMeta[K]) => void;
  onUpdateBoostConfig: <K extends keyof BoostConfigFlags>(
    key: K,
    value: BoostConfigFlags[K],
  ) => void;
  onUpdateAdminSettings: <K extends keyof AdminSettingsConfig>(
    key: K,
    value: AdminSettingsConfig[K],
  ) => void;
  onUpdatePhpExtensions: <K extends keyof PhpExtensionsConfig>(
    key: K,
    value: PhpExtensionsConfig[K],
  ) => void;
}

const PRIMARY_NAV_OPTIONS: Array<{ key: PrimaryNavKey; label: string }> = [
  { key: 'home', label: 'Home (home)' },
  { key: 'myhome', label: 'Dashboard (myhome)' },
  { key: 'courses', label: 'My courses (courses)' },
  { key: 'siteadminnode', label: 'Site administration (siteadminnode)' },
];

const EXTRA_REGION_OPTIONS: Array<{ key: ExtraBlockRegionKey; label: string }> = [
  { key: 'above-content', label: 'Above main content (above-content)' },
  { key: 'below-content', label: 'Below main content (below-content)' },
  { key: 'footer-top', label: 'Full-width above footer (footer-top)' },
];

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  config,
  onUpdateMeta,
  onUpdateBoostConfig,
  onUpdateAdminSettings,
  onUpdatePhpExtensions,
}) => {
  const [newIconKey, setNewIconKey] = useState('');
  const [newIconFa, setNewIconFa] = useState('');

  const slugError = validateSlug(config.meta.slug);
  const s = config.adminSettings;
  const php = config.phpExtensions;

  const toggleRemovedNav = (key: PrimaryNavKey) => {
    const current = config.boostConfig.removedPrimaryNavItems;
    const next = current.includes(key)
      ? current.filter((item) => item !== key)
      : [...current, key];
    onUpdateBoostConfig('removedPrimaryNavItems', next);
  };

  const toggleExtraRegion = (key: ExtraBlockRegionKey) => {
    const current = config.boostConfig.extraBlockRegions;
    const next = current.includes(key)
      ? current.filter((item) => item !== key)
      : [...current, key];
    onUpdateBoostConfig('extraBlockRegions', next);
  };

  const parseCsvList = (raw: string): string[] =>
    raw
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

  const handleAddIconOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIconKey.trim() || !newIconFa.trim()) return;
    onUpdatePhpExtensions('iconOverrides', [
      ...php.iconOverrides,
      { moodleKey: newIconKey.trim(), faClass: newIconFa.trim() },
    ]);
    setNewIconKey('');
    setNewIconFa('');
  };

  const handleRemoveIconOverride = (idx: number) => {
    onUpdatePhpExtensions(
      'iconOverrides',
      php.iconOverrides.filter((_, i) => i !== idx),
    );
  };

  return (
    <div className="panel-stack">
      <div className="panel-section">
        <div className="group-title">Plugin Metadata (version.php &amp; lang)</div>
        <label className="stacked-field">
          <span>Theme slug (component: theme_{config.meta.slug || '...'})</span>
          <input
            type="text"
            className="text-input mono"
            value={config.meta.slug}
            onChange={(e) => onUpdateMeta('slug', e.target.value.toLowerCase())}
          />
        </label>
        {slugError && <div className="inline-error">{slugError}</div>}

        <label className="stacked-field">
          <span>Display name ($string['pluginname'])</span>
          <input
            type="text"
            className="text-input"
            value={config.meta.displayName}
            onChange={(e) => onUpdateMeta('displayName', e.target.value)}
          />
        </label>

        <label className="stacked-field">
          <span>Description</span>
          <input
            type="text"
            className="text-input"
            value={config.meta.description}
            onChange={(e) => onUpdateMeta('description', e.target.value)}
          />
        </label>

        <div className="field-grid">
          <label className="stacked-field">
            <span>Version (YYYYMMDDXX)</span>
            <input
              type="text"
              className="text-input mono"
              value={config.meta.version}
              onChange={(e) => onUpdateMeta('version', e.target.value)}
            />
          </label>
          <label className="stacked-field">
            <span>Moodle 5+ requires</span>
            <input
              type="text"
              className="text-input mono"
              value={config.meta.moodleRequires}
              onChange={(e) => onUpdateMeta('moodleRequires', e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Boost config.php Behavior Flags</div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.hasEditSwitch}
            onChange={(e) => onUpdateBoostConfig('hasEditSwitch', e.target.checked)}
          />
          <span>$THEME-&gt;haseditswitch (Edit mode toggle)</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.usesCourseIndex}
            onChange={(e) => onUpdateBoostConfig('usesCourseIndex', e.target.checked)}
          />
          <span>$THEME-&gt;usescourseindex (Left course index drawer)</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.includeEditorSheet}
            onChange={(e) => onUpdateBoostConfig('includeEditorSheet', e.target.checked)}
          />
          <span>$THEME-&gt;editor_sheets (generate TinyMCE style/editor.css)</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.activityHeaderHideDescription}
            onChange={(e) =>
              onUpdateBoostConfig('activityHeaderHideDescription', e.target.checked)
            }
          />
          <span>activityheaderconfig: hide activity description</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.activityHeaderHideCompletion}
            onChange={(e) =>
              onUpdateBoostConfig('activityHeaderHideCompletion', e.target.checked)
            }
          />
          <span>activityheaderconfig: hide completion info</span>
        </label>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={config.boostConfig.generateMobileCss}
            onChange={(e) => onUpdateBoostConfig('generateMobileCss', e.target.checked)}
          />
          <span>Generate style/mobile.css (for Moodle App Premium mobilecssurl)</span>
        </label>

        <div className="field-grid">
          <label className="stacked-field">
            <span>unaddableblocks (comma-separated)</span>
            <input
              type="text"
              className="text-input mono"
              placeholder="navigation, settings"
              value={config.boostConfig.unaddableBlocks.join(', ')}
              onChange={(e) =>
                onUpdateBoostConfig('unaddableBlocks', parseCsvList(e.target.value))
              }
            />
          </label>
          <label className="stacked-field">
            <span>requiredblocks (comma-separated)</span>
            <input
              type="text"
              className="text-input mono"
              placeholder="navigation"
              value={config.boostConfig.requiredBlocks.join(', ')}
              onChange={(e) =>
                onUpdateBoostConfig('requiredBlocks', parseCsvList(e.target.value))
              }
            />
          </label>
        </div>
      </div>

      <div className="panel-section">
        <div className="group-title">Hide Primary Nav Items ($THEME-&gt;removedprimarynavitems)</div>
        {PRIMARY_NAV_OPTIONS.map((opt) => (
          <label key={opt.key} className="checkbox-field">
            <input
              type="checkbox"
              checked={config.boostConfig.removedPrimaryNavItems.includes(opt.key)}
              onChange={() => toggleRemovedNav(opt.key)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      <div className="panel-section">
        <div className="group-title">Extra Block Regions ($THEME-&gt;layouts + lang strings)</div>
        {EXTRA_REGION_OPTIONS.map((opt) => (
          <label key={opt.key} className="checkbox-field">
            <input
              type="checkbox"
              checked={config.boostConfig.extraBlockRegions.includes(opt.key)}
              onChange={() => toggleExtraRegion(opt.key)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      <div className="panel-section">
        <div className="group-title">In-Moodle Admin Settings (settings.php)</div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={s.enabled}
            onChange={(e) => onUpdateAdminSettings('enabled', e.target.checked)}
          />
          <span>Generate settings.php (Brand colour + Raw SCSS tabs)</span>
        </label>
        {s.enabled && (
          <div className="sub-group">
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={s.includeLogoUpload}
                onChange={(e) => onUpdateAdminSettings('includeLogoUpload', e.target.checked)}
              />
              <span>Logo upload picker (+ pluginfile handler)</span>
            </label>
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={s.includeLoginBgUpload}
                onChange={(e) =>
                  onUpdateAdminSettings('includeLoginBgUpload', e.target.checked)
                }
              />
              <span>Login background upload picker</span>
            </label>
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={s.includeAnnouncementBanner}
                onChange={(e) =>
                  onUpdateAdminSettings('includeAnnouncementBanner', e.target.checked)
                }
              />
              <span>Site-wide announcement banner settings</span>
            </label>
            {s.includeAnnouncementBanner && (
              <div className="field-grid">
                <label className="stacked-field">
                  <span>Default banner text (live preview)</span>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="Scheduled maintenance Sunday 2am UTC"
                    value={s.defaultBannerText}
                    onChange={(e) =>
                      onUpdateAdminSettings('defaultBannerText', e.target.value)
                    }
                  />
                </label>
                <label className="stacked-field">
                  <span>Banner tone</span>
                  <select
                    className="text-input"
                    value={s.defaultBannerTone}
                    onChange={(e) =>
                      onUpdateAdminSettings(
                        'defaultBannerTone',
                        e.target.value as AdminSettingsConfig['defaultBannerTone'],
                      )
                    }
                  >
                    <option value="info">Info</option>
                    <option value="warning">Warning</option>
                    <option value="primary">Primary</option>
                    <option value="success">Success</option>
                  </select>
                </label>
              </div>
            )}
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={s.includeFooterSettings}
                onChange={(e) =>
                  onUpdateAdminSettings('includeFooterSettings', e.target.checked)
                }
              />
              <span>Footer note, Privacy &amp; Imprint URL settings</span>
            </label>
          </div>
        )}
      </div>

      <div className="panel-section">
        <div className="group-title">PHP Renderers &amp; Custom Icons (classes/output/)</div>
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={php.generateCoreRenderer}
            onChange={(e) => onUpdatePhpExtensions('generateCoreRenderer', e.target.checked)}
          />
          <span>Generate classes/output/core_renderer.php</span>
        </label>
        {php.generateCoreRenderer && (
          <div className="sub-group">
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={php.addRoleBodyClasses}
                onChange={(e) => onUpdatePhpExtensions('addRoleBodyClasses', e.target.checked)}
              />
              <span>Add authenticated / siteadmin body CSS classes</span>
            </label>
          </div>
        )}
        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={php.generateIconSystem}
            onChange={(e) => onUpdatePhpExtensions('generateIconSystem', e.target.checked)}
          />
          <span>Generate classes/output/icon_system_fontawesome.php</span>
        </label>
        {php.generateIconSystem && (
          <div className="sub-group">
            {php.iconOverrides.map((ov, idx) => (
              <div key={`${ov.moodleKey}-${idx}`} className="icon-override-row">
                <span className="mono small-muted">
                  {ov.moodleKey} → {ov.faClass}
                </span>
                <button
                  type="button"
                  className="btn-ghost danger-text"
                  onClick={() => handleRemoveIconOverride(idx)}
                >
                  ×
                </button>
              </div>
            ))}
            <form className="add-template-row" onSubmit={handleAddIconOverride}>
              <input
                type="text"
                className="text-input mono compact"
                placeholder="core:i/settings"
                value={newIconKey}
                onChange={(e) => setNewIconKey(e.target.value)}
              />
              <input
                type="text"
                className="text-input mono compact"
                placeholder="fa-sliders"
                value={newIconFa}
                onChange={(e) => setNewIconFa(e.target.value)}
              />
              <button type="submit" className="btn-secondary">
                +
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
