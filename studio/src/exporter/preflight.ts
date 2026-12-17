import { ThemeConfig, validateSlug } from '../schema/themeConfig';
import { bsColorContrast, getContrastRatio, wcagGrade } from '../preview/colorMath';
import { renderMoodleMustache } from '../preview/mustacheEngine';
import { generatePluginFiles } from './pluginGenerator';

export interface PreflightCheck {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

export function runPreflightChecks(config: ThemeConfig): PreflightCheck[] {
  const checks: PreflightCheck[] = [];

  // 1. Slug & version
  const slugErr = validateSlug(config.meta.slug);
  checks.push({
    id: 'slug',
    label: 'Plugin slug & component',
    status: slugErr ? 'fail' : 'pass',
    detail: slugErr ?? `theme_${config.meta.slug} is valid`,
  });

  const versionOk = /^\d{10}$/.test(config.meta.version);
  checks.push({
    id: 'version',
    label: 'Version format (YYYYMMDDXX)',
    status: versionOk ? 'pass' : 'warn',
    detail: versionOk
      ? config.meta.version
      : `"${config.meta.version}" is not 10 digits; exporter will fall back to default.`,
  });

  // 2. Mustache syntax across all templates
  const templateErrors: string[] = [];
  for (const key of Object.keys(config.templates)) {
    const res = renderMoodleMustache(key, config.templates, {});
    if (res.error) {
      templateErrors.push(`${key}: ${res.error}`);
    }
  }
  checks.push({
    id: 'mustache',
    label: `Mustache syntax (${Object.keys(config.templates).length} templates)`,
    status: templateErrors.length > 0 ? 'fail' : 'pass',
    detail:
      templateErrors.length > 0
        ? templateErrors.join(' | ')
        : 'All templates parse cleanly',
  });

  // 3. WCAG Contrast checks
  const t = config.tokens;
  const d = config.darkTokens;

  const primaryText = bsColorContrast(t.primary);
  const primaryRatio = getContrastRatio(primaryText, t.primary);
  checks.push({
    id: 'contrast-primary',
    label: 'Primary button contrast',
    status: primaryRatio >= 4.5 ? 'pass' : 'warn',
    detail: `${primaryRatio.toFixed(2)}:1 (${wcagGrade(primaryRatio)}) with ${primaryText} text`,
  });

  const navbarRatio = getContrastRatio(t.navbarColor, t.navbarBg);
  checks.push({
    id: 'contrast-navbar',
    label: 'Navbar text contrast',
    status: navbarRatio >= 4.5 ? 'pass' : 'fail',
    detail: `${navbarRatio.toFixed(2)}:1 (${wcagGrade(navbarRatio)})`,
  });

  const bodyRatio = getContrastRatio(t.bodyColor, t.bodyBg);
  checks.push({
    id: 'contrast-body',
    label: 'Light mode body text contrast',
    status: bodyRatio >= 4.5 ? 'pass' : 'fail',
    detail: `${bodyRatio.toFixed(2)}:1 (${wcagGrade(bodyRatio)})`,
  });

  const linkRatio = getContrastRatio(t.linkColor, t.bodyBg);
  checks.push({
    id: 'contrast-link',
    label: 'Light mode link contrast',
    status: linkRatio >= 4.5 ? 'pass' : 'warn',
    detail: `${linkRatio.toFixed(2)}:1 (${wcagGrade(linkRatio)})`,
  });

  const darkBodyRatio = getContrastRatio(d.bodyColorDark, d.bodyBgDark);
  checks.push({
    id: 'contrast-dark',
    label: 'Dark mode body text contrast',
    status: darkBodyRatio >= 4.5 ? 'pass' : 'fail',
    detail: `${darkBodyRatio.toFixed(2)}:1 (${wcagGrade(darkBodyRatio)})`,
  });

  // 4. Lang string completeness for settings.php
  if (!slugErr && config.adminSettings.enabled) {
    const files = generatePluginFiles(config);
    const settingsPhp =
      files.find((f) => f.path.endsWith('/settings.php'))?.content ?? '';
    const langPhp =
      files.find((f) => f.path.includes('/lang/en/'))?.content ?? '';
    const missing: string[] = [];
    const regex = new RegExp(
      `get_string\\('([^']+)',\\s*'theme_${config.meta.slug}'\\)`,
      'g',
    );
    for (const match of settingsPhp.matchAll(regex)) {
      if (!langPhp.includes(`$string['${match[1]}']`)) {
        missing.push(match[1]);
      }
    }
    checks.push({
      id: 'lang-strings',
      label: 'settings.php language strings',
      status: missing.length > 0 ? 'fail' : 'pass',
      detail:
        missing.length > 0
          ? `Missing lang strings: ${missing.join(', ')}`
          : 'All settings.php strings exist in lang/en/',
    });
  }

  // 5. Uploaded pix/ asset size check
  const largeAssets: string[] = [];
  const assetList: Array<[string, string]> = [
    ['logo', config.assets.logoDataUrl],
    ['compactlogo', config.assets.compactLogoDataUrl],
    ['favicon', config.assets.faviconDataUrl],
    ['loginbg', config.assets.loginBgDataUrl],
    ['screenshot', config.assets.screenshotDataUrl],
  ];
  for (const [name, dataUrl] of assetList) {
    if (!dataUrl) continue;
    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    if (approxBytes > 500 * 1024) {
      largeAssets.push(`${name} (~${Math.round(approxBytes / 1024)} KB)`);
    }
  }
  checks.push({
    id: 'asset-size',
    label: 'Bundled pix/ image sizes',
    status: largeAssets.length > 0 ? 'warn' : 'pass',
    detail:
      largeAssets.length > 0
        ? `Large images (>500 KB): ${largeAssets.join(', ')}`
        : 'All bundled images are lightweight',
  });

  // 6. Moodle 5+ core_scss compiler guard: external @import url(...) throws in scssphp
  const hasExternalImport = /@import\s+url\s*\(/i.test(config.postScss);
  checks.push({
    id: 'scss-import-guard',
    label: 'Moodle 5+ core_scss compatibility',
    status: hasExternalImport ? 'fail' : 'pass',
    detail: hasExternalImport
      ? 'Remove @import url(...) from raw post.scss — Moodle core_scss throws "file not found" on external imports. Use Assets > Webfont (injected via db/hooks.php) instead.'
      : 'No incompatible @import url(...) directives in raw SCSS',
  });

  return checks;
}
