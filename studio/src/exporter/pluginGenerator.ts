import JSZip from 'jszip';
import {
  DEFAULT_TEMPLATES,
  ExtraBlockRegionKey,
  ThemeConfig,
  validateSlug,
  WEBFONT_CATALOG,
} from '../schema/themeConfig';
import {
  buildLayoutStyleCss,
  getActiveWebfontUrl,
  getHeadingsWebfontUrl,
} from '../preview/mustacheEngine';
import { bsColorContrast, ensureReadableLink, getSurfaceColors } from '../preview/colorMath';
import { ICON_PACK, renderIconSvg } from '../preview/iconPack';

export interface GeneratedFile {
  path: string; // e.g. myboost/config.php
  content: string;
  encoding?: 'utf8' | 'base64';
}

const REGION_LABELS: Record<ExtraBlockRegionKey, string> = {
  'above-content': 'Above main content',
  'below-content': 'Below main content',
  'footer-top': 'Footer top',
};

function phpEscapeSingle(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function parseDataUrl(dataUrl: string): { ext: string; base64: string } | null {
  const match = /^data:image\/([a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl.trim());
  if (!match) return null;
  const mimeSubtype = match[1].toLowerCase();
  const extMap: Record<string, string> = {
    png: 'png',
    jpeg: 'jpg',
    jpg: 'jpg',
    'svg+xml': 'svg',
    webp: 'webp',
    'x-icon': 'ico',
    'vnd.microsoft.icon': 'ico',
  };
  return {
    ext: extMap[mimeSubtype] ?? 'png',
    base64: match[2],
  };
}

export function generatePreScss(config: ThemeConfig): string {
  const t = config.tokens;
  const d = config.darkTokens;
  return `// Pre-SCSS variables for Moodle 5+ Boost child theme (${config.meta.slug})
// Loaded before Bootstrap 5 and Moodle Boost SCSS compilation.

// Brand & semantic colors (Bootstrap 5)
$primary: ${t.primary};
$secondary: ${t.secondary};
$success: ${t.success};
$info: ${t.info};
$warning: ${t.warning};
$danger: ${t.danger};

// Light mode surfaces & links
$body-bg: ${t.bodyBg};
$body-color: ${t.bodyColor};
$link-color: ${t.linkColor};
$drawer-bg: ${t.drawerBg};

// Dark mode tokens (Bootstrap 5.3 + Moodle 5.3 colour-mode.scss)
$body-bg-dark: ${d.bodyBgDark};
$body-color-dark: ${d.bodyColorDark};
$link-color-dark: ${d.linkColorDark};
$border-color-dark: ${d.borderColorDark};
$dark-surface-page: ${d.bodyBgDark};
$dark-surface-raised: ${d.cardBgDark};
$dark-surface-recessed: ${d.drawerBgDark};
$login-layout-left-bg: ${t.loginBg};

// Component-level Bootstrap 5 tokens
$card-bg: ${t.cardBg};
$card-border-color: ${t.cardBorderColor};
$card-border-radius: ${t.cardBorderRadius};
$btn-border-radius: ${t.btnBorderRadius};
$btn-font-weight: ${t.btnFontWeight};
$input-border-color: ${t.inputBorderColor};
$input-border-radius: ${t.inputBorderRadius};
$table-striped-bg: ${t.tableStripedBg};
$table-hover-bg: ${t.tableHoverBg};
$table-border-color: ${t.tableBorderColor};

// Overlays: modals, dropdowns, popovers, tooltips (Bootstrap 5)
$modal-content-bg: ${t.modalBg};
$modal-content-border-radius: ${t.modalBorderRadius};
$dropdown-bg: ${t.dropdownBg};
$dropdown-link-hover-bg: ${t.dropdownHoverBg};
$popover-bg: ${t.popoverBg};
$tooltip-bg: ${t.tooltipBg};

// Typography & spacing
$font-family-sans-serif: ${t.fontFamily};
$headings-font-family: ${t.headingsFont !== 'inherit' && WEBFONT_CATALOG[t.headingsFont] ? WEBFONT_CATALOG[t.headingsFont].stack : 'null'};
$font-family-monospace: ${t.fontFamilyMonospace};
$font-size-base: ${t.fontSizeBase};
$line-height-base: ${t.lineHeightBase};
$headings-font-weight: ${t.headingsFontWeight};
$spacer: ${t.spacer};
$focus-ring-width: ${t.focusRingWidth};
$courseindex-item-active-bg: ${t.courseIndexActiveBg};

// Shape & elevation
$enable-rounded: ${t.enableRounded};
$enable-shadows: ${t.enableShadows};
$border-radius: ${t.borderRadius};

// Moodle Boost 5 layout widths & heights
$course-content-maxwidth: ${t.courseContentMaxWidth};
$navbar-height: ${t.navbarHeight};
$drawer-left-width: ${t.drawerLeftWidth};
$drawer-right-width: ${t.drawerRightWidth};

// Moodle activity icon purpose colors
$activity-icon-assessment-bg: ${t.activityAssessmentBg};
$activity-icon-collaboration-bg: ${t.activityCollaborationBg};
$activity-icon-communication-bg: ${t.activityCommunicationBg};
$activity-icon-content-bg: ${t.activityContentBg};
$activity-icon-administration-bg: ${t.activityAdministrationBg};
`;
}

export function generatePostScss(config: ThemeConfig): string {
  const t = config.tokens;
  const d = config.darkTokens;
  const navShadowRule = t.navbarShadow
    ? '    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);\n'
    : '';
  const layoutStyleCss = buildLayoutStyleCss(config).trim();

  // Surface-aware foreground/muted/link pairs for nested containers
  const heroSurface = getSurfaceColors(t.loginBg);
  const headerSurface = getSurfaceColors(t.headerBannerBg);
  const cardSurface = getSurfaceColors(t.cardBg);
  const drawerSurface = getSurfaceColors(t.drawerBg);
  const dropdownSurface = getSurfaceColors(t.dropdownBg);
  const heroLink = ensureReadableLink(t.linkColor, t.loginBg);
  const headerLink = ensureReadableLink(t.linkColor, t.headerBannerBg);
  const heroDarkSurface = getSurfaceColors(d.loginBgDark);
  const heroDarkLink = ensureReadableLink(d.linkColorDark, d.loginBgDark);
  const cardDarkSurface = getSurfaceColors(d.cardBgDark);
  const drawerDarkSurface = getSurfaceColors(d.drawerBgDark);

  const jsCss =
    config.jsFeatures.focusMode || config.jsFeatures.accessibilityBar
      ? `
// Interactive JS feature styles
body.boost-focus-mode .drawer-left,
body.boost-focus-mode .drawer-right,
body.boost-focus-mode .navbar.fixed-top {
    display: none !important;
}
body.boost-high-contrast {
    filter: contrast(1.25);
}
`
      : '';

  const primaryIconInvert =
    bsColorContrast(t.primary) === '#ffffff'
      ? `.btn-primary img.icon[src*="lucide/"],\n.text-bg-primary img.icon[src*="lucide/"] {\n    filter: brightness(0) invert(1);\n}\n`
      : '';
  const navbarIconInvert =
    bsColorContrast(t.navbarBg) === '#ffffff'
      ? `.navbar.fixed-top img.icon[src*="lucide/"] {\n    filter: brightness(0) invert(1);\n}\n`
      : '';
  const drawerIconInvert =
    bsColorContrast(t.drawerBg) === '#ffffff'
      ? `.drawer img.icon[src*="lucide/"] {\n    filter: brightness(0) invert(1);\n}\n`
      : '';

  const baseRules = `// Post-SCSS overrides for Moodle 5+ Boost child theme (${config.meta.slug})
// Appended after Bootstrap 5 and Moodle Boost compilation.
// External Google Fonts are injected via db/hooks.php (<link rel="stylesheet">) for Moodle core_scss compatibility.

// Keep Studio static flex sidebars visible inline instead of Boost's off-screen fixed drawer
.drawer.studio-drawer-static {
    position: static !important;
    left: auto !important;
    right: auto !important;
    top: auto !important;
    visibility: visible !important;
    transform: none !important;
    height: auto !important;
    flex-shrink: 0;
    z-index: 1;
}

// Moodle {{#pix}} lucide/* renders <img class="icon"> — normalize spacing and auto-invert on dark surfaces
img.icon[src*="lucide/"] {
    width: 1rem;
    height: 1rem;
    margin-right: 0 !important;
    vertical-align: -0.125em;
}
.badge img.icon[src*="lucide/"],
.btn-sm img.icon[src*="lucide/"] {
    width: 0.875rem;
    height: 0.875rem;
}
.text-bg-dark img.icon[src*="lucide/"],
.text-bg-danger img.icon[src*="lucide/"],
.text-bg-success img.icon[src*="lucide/"],
.text-white img.icon[src*="lucide/"],
[data-bs-theme="dark"] img.icon[src*="lucide/"] {
    filter: brightness(0) invert(1);
}
${primaryIconInvert}${navbarIconInvert}${drawerIconInvert}

.navbar.fixed-top,
.navbar.fixed-top.bg-body {
    background-color: ${t.navbarBg} !important;
    color: ${t.navbarColor};
${navShadowRule}}
.navbar.fixed-top .navbar-brand,
.navbar.fixed-top .nav-link,
.navbar.fixed-top .moremenu .nav-link {
    color: ${t.navbarColor};
}

#page-header.boost-full-header {
    background-color: ${t.headerBannerBg};
    color: ${headerSurface.text};
    --bs-body-color: ${headerSurface.text};
    --bs-heading-color: ${headerSurface.text};
    --bs-secondary-color: ${headerSurface.muted};
    --bs-link-color: ${headerLink};
    a:not(.btn):not(.dropdown-item) {
        color: ${headerLink};
    }
}

.drawer,
.drawer-left,
.drawer-right {
    background-color: ${t.drawerBg};
    color: ${drawerSurface.text};
    --bs-secondary-color: ${drawerSurface.muted};
}

.card {
    color: ${cardSurface.text};
    --bs-body-color: ${cardSurface.text};
    --bs-heading-color: ${cardSurface.text};
    --bs-secondary-color: ${cardSurface.muted};
}

.pagelayout-login #page,
.login-wrapper,
.frontpage-hero {
    background-color: ${t.loginBg};
    color: ${heroSurface.text};
    --bs-body-color: ${heroSurface.text};
    --bs-heading-color: ${heroSurface.text};
    --bs-secondary-color: ${heroSurface.muted};
    --bs-link-color: ${heroLink};
    --bs-link-hover-color: ${heroSurface.text};
    a:not(.btn):not(.dropdown-item),
    .btn-link,
    .login-languagemenu .btn,
    .login-cookiesnotice .btn {
        color: ${heroLink};
    }
    a:not(.btn):not(.dropdown-item):hover,
    .btn-link:hover,
    .login-languagemenu .btn:hover,
    .login-cookiesnotice .btn:hover {
        color: ${heroSurface.text};
    }
    .form-control,
    .form-select {
        background-color: ${t.cardBg};
        color: ${cardSurface.text};
        border-color: ${t.inputBorderColor};
    }
    .form-control::placeholder {
        color: ${cardSurface.muted};
    }
    .dropdown-menu {
        background-color: ${t.dropdownBg};
        color: ${dropdownSurface.text};
        --bs-dropdown-link-color: ${dropdownSurface.text};
    }
}

// Dark mode surface overrides (Moodle 5.3+ color modes & --mds-* Design System)
[data-bs-theme="dark"] {
    --mds-bg-surface-default: ${d.cardBgDark};
    --mds-bg-surface-subtle: ${d.drawerBgDark};
    --mds-text-default: ${d.bodyColorDark};
    --mds-border-default: ${d.borderColorDark};
    .navbar.fixed-top,
    .navbar.fixed-top.bg-body {
        background-color: ${d.navbarBgDark} !important;
        color: ${d.navbarColorDark};
    }
    .navbar.fixed-top .navbar-brand,
    .navbar.fixed-top .nav-link {
        color: ${d.navbarColorDark};
    }
    .drawer,
    .drawer-left,
    .drawer-right {
        background-color: ${d.drawerBgDark};
        color: ${drawerDarkSurface.text};
        --bs-secondary-color: ${drawerDarkSurface.muted};
    }
    .card {
        background-color: ${d.cardBgDark};
        border-color: ${d.cardBorderColorDark};
        color: ${cardDarkSurface.text};
        --bs-body-color: ${cardDarkSurface.text};
        --bs-heading-color: ${cardDarkSurface.text};
        --bs-secondary-color: ${cardDarkSurface.muted};
    }
    .pagelayout-login #page,
    .login-wrapper,
    .frontpage-hero {
        background-color: ${d.loginBgDark};
        color: ${heroDarkSurface.text};
        --bs-body-color: ${heroDarkSurface.text};
        --bs-heading-color: ${heroDarkSurface.text};
        --bs-secondary-color: ${heroDarkSurface.muted};
        --bs-link-color: ${heroDarkLink};
        --bs-link-hover-color: ${heroDarkSurface.text};
        a:not(.btn):not(.dropdown-item),
        .btn-link,
        .login-languagemenu .btn,
        .login-cookiesnotice .btn {
            color: ${heroDarkLink};
        }
        .form-control,
        .form-select {
            background-color: ${d.cardBgDark};
            color: ${cardDarkSurface.text};
            border-color: ${d.borderColorDark};
        }
    }
}
${layoutStyleCss ? `\n// Layout & style variants\n${layoutStyleCss}\n` : ''}${jsCss}`;
  const userRules = config.postScss.trim();
  return userRules ? `${baseRules}\n// Custom rules\n${userRules}\n` : baseRules;
}

function generateEditorCss(config: ThemeConfig): string {
  const t = config.tokens;
  return `/* TinyMCE editor stylesheet for theme_${config.meta.slug} */
body {
    font-family: ${t.fontFamily};
    font-size: ${t.fontSizeBase};
    color: ${t.bodyColor};
    background-color: ${t.bodyBg};
}
a {
    color: ${t.linkColor};
}
h1, h2, h3, h4, h5, h6 {
    font-weight: ${t.headingsFontWeight};
}
`;
}

function generateMobileCss(config: ThemeConfig): string {
  const t = config.tokens;
  return `/* Moodle Mobile App CSS (Ionic / Moodle App Premium or Branded App)
 * Configure at: Site administration > Mobile app > Mobile appearance > mobilecssurl
 * URL: https://YOUR-MOODLE-SITE/theme/${config.meta.slug}/style/mobile.css
 */
:root {
    --primary: ${t.primary};
    --ion-color-primary: ${t.primary};
    --ion-color-secondary: ${t.secondary};
    --ion-color-success: ${t.success};
    --ion-color-warning: ${t.warning};
    --ion-color-danger: ${t.danger};
    --ion-background-color: ${t.bodyBg};
    --ion-text-color: ${t.bodyColor};
    --ion-font-family: ${t.fontFamily};
    --core-header-toolbar-background: ${t.navbarBg};
    --core-header-toolbar-color: ${t.navbarColor};
    --core-link-color: ${t.linkColor};
}
`;
}

function generateSettingsPhp(config: ThemeConfig): string {
  const slug = config.meta.slug;
  const s = config.adminSettings;

  const logoUploadPhp = s.includeLogoUpload
    ? `
    $setting = new admin_setting_configstoredfile(
        'theme_${slug}/logo',
        get_string('logo', 'theme_${slug}'),
        get_string('logo_desc', 'theme_${slug}'),
        'logo'
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);
`
    : '';

  const loginBgUploadPhp = s.includeLoginBgUpload
    ? `
    $setting = new admin_setting_configstoredfile(
        'theme_${slug}/loginbgimage',
        get_string('loginbgimage', 'theme_${slug}'),
        get_string('loginbgimage_desc', 'theme_${slug}'),
        'loginbgimage'
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);
`
    : '';

  const bannerTabPhp = s.includeAnnouncementBanner
    ? `
    // Announcement banner settings.
    $setting = new admin_setting_configcheckbox(
        'theme_${slug}/bannerenabled',
        get_string('bannerenabled', 'theme_${slug}'),
        get_string('bannerenabled_desc', 'theme_${slug}'),
        ${s.defaultBannerText.trim() ? '1' : '0'}
    );
    $page->add($setting);

    $setting = new admin_setting_configtext(
        'theme_${slug}/bannertext',
        get_string('bannertext', 'theme_${slug}'),
        get_string('bannertext_desc', 'theme_${slug}'),
        '${phpEscapeSingle(s.defaultBannerText)}'
    );
    $page->add($setting);
`
    : '';

  const footerSettingsPhp = s.includeFooterSettings
    ? `
    // Footer & legal links.
    $setting = new admin_setting_configtext(
        'theme_${slug}/footernote',
        get_string('footernote', 'theme_${slug}'),
        get_string('footernote_desc', 'theme_${slug}'),
        '${phpEscapeSingle(s.defaultFooterNote)}'
    );
    $page->add($setting);

    $setting = new admin_setting_configtext(
        'theme_${slug}/privacyurl',
        get_string('privacyurl', 'theme_${slug}'),
        get_string('privacyurl_desc', 'theme_${slug}'),
        '${phpEscapeSingle(s.defaultPrivacyUrl)}'
    );
    $page->add($setting);

    $setting = new admin_setting_configtext(
        'theme_${slug}/imprinturl',
        get_string('imprinturl', 'theme_${slug}'),
        get_string('imprinturl_desc', 'theme_${slug}'),
        '${phpEscapeSingle(s.defaultImprintUrl)}'
    );
    $page->add($setting);
`
    : '';

  return `<?php
// This file is part of Moodle - http://moodle.org/
//
// Generated by Moodle 5+ Boost Theme Studio.

defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {
    $settings = new theme_boost_admin_settingspage_tabs(
        'themesetting${slug}',
        get_string('configtitle', 'theme_${slug}')
    );

    // General settings tab.
    $page = new admin_settingpage('theme_${slug}_general', get_string('generalsettings', 'theme_${slug}'));

    $setting = new admin_setting_configcolourpicker(
        'theme_${slug}/brandcolor',
        get_string('brandcolor', 'theme_${slug}'),
        get_string('brandcolor_desc', 'theme_${slug}'),
        '${phpEscapeSingle(config.tokens.primary)}'
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);
${logoUploadPhp}${loginBgUploadPhp}${bannerTabPhp}${footerSettingsPhp}
    $settings->add($page);

    // Advanced SCSS tab.
    $page = new admin_settingpage('theme_${slug}_advanced', get_string('advancedsettings', 'theme_${slug}'));

    $setting = new admin_setting_scsscode(
        'theme_${slug}/scsspre',
        get_string('rawscsspre', 'theme_${slug}'),
        get_string('rawscsspre_desc', 'theme_${slug}'),
        '',
        PARAM_RAW
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);

    $setting = new admin_setting_scsscode(
        'theme_${slug}/scss',
        get_string('rawscss', 'theme_${slug}'),
        get_string('rawscss_desc', 'theme_${slug}'),
        '',
        PARAM_RAW
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);

    $settings->add($page);
}
`;
}

function generateCoreRendererPhp(config: ThemeConfig): string {
  const slug = config.meta.slug;
  const roleClassMethod = config.phpExtensions.addRoleBodyClasses
    ? `
    /**
     * Adds role-aware CSS classes to the page body.
     *
     * @param array $additionalclasses
     * @return string
     */
    public function body_css_classes(array $additionalclasses = []) {
        if (isloggedin() && !isguestuser()) {
            $additionalclasses[] = 'user-authenticated';
            if (is_siteadmin()) {
                $additionalclasses[] = 'user-role-siteadmin';
            }
        }
        return parent::body_css_classes($additionalclasses);
    }
`
    : '';

  return `<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_${slug}\\output;

defined('MOODLE_INTERNAL') || die();

/**
 * Custom core renderer for theme_${slug}.
 */
class core_renderer extends \\theme_boost\\output\\core_renderer {
${roleClassMethod}
    /**
     * Returns optional announcement banner HTML from theme settings.
     *
     * @return string
     */
    public function announcement_banner(): string {
        $enabled = get_config('theme_${slug}', 'bannerenabled');
        $text = trim((string) get_config('theme_${slug}', 'bannertext'));
        if (empty($enabled) || $text === '') {
            return '';
        }
        return \\html_writer::div(
            format_string($text),
            'alert alert-${config.adminSettings.defaultBannerTone} rounded-0 text-center py-2 mb-0 small'
        );
    }
}
`;
}

function generateIconSystemPhp(config: ThemeConfig): string {
  const slug = config.meta.slug;
  const mapEntries = config.phpExtensions.iconOverrides
    .filter((o) => o.moodleKey.trim() && o.faClass.trim())
    .map(
      (o) =>
        `        '${phpEscapeSingle(o.moodleKey.trim())}' => '${phpEscapeSingle(o.faClass.trim())}',`,
    )
    .join('\n');

  return `<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_${slug}\\output;

defined('MOODLE_INTERNAL') || die();

/**
 * Custom FontAwesome icon mapping for theme_${slug}.
 */
class icon_system_fontawesome extends \\core\\output\\icon_system_fontawesome {
    /**
     * Override specific Moodle icon keys with custom FontAwesome classes.
     *
     * @return array
     */
    public function get_core_icon_map() {
        $iconmap = parent::get_core_icon_map();
        $overrides = [
${mapEntries}
        ];
        return array_merge($iconmap, $overrides);
    }
}
`;
}

function generatePrivacyProviderPhp(slug: string): string {
  return `<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_${slug}\\privacy;

defined('MOODLE_INTERNAL') || die();

/**
 * Privacy Subsystem for theme_${slug} implementing null_provider.
 */
class provider implements \\core_privacy\\local\\metadata\\null_provider {
    /**
     * Get the language string identifier explaining that this plugin stores no personal data.
     *
     * @return string
     */
    public static function get_reason(): string {
        return 'privacy:metadata';
    }
}
`;
}

function generateHooksPhp(slug: string): string {
  return `<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

$callbacks = [
    [
        'hook' => \\core\\hook\\output\\before_standard_head_html_generation::class,
        'callback' => [\\theme_${slug}\\hook_callbacks::class, 'before_standard_head_html_generation'],
    ],
];
`;
}

function generateHookCallbacksPhp(slug: string, fontUrls: string[]): string {
  const linkLines = [
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    ...fontUrls.map((url) => `<link rel="stylesheet" href="${url}">`),
  ]
    .map((line) => `            '${phpEscapeSingle(line)}' . "\\n"`)
    .join("\n            . ");

  return `<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_${slug};

defined('MOODLE_INTERNAL') || die();

/**
 * Moodle 5+ Hook callbacks for theme_${slug}.
 */
class hook_callbacks {
    /**
     * Injects configured Google Fonts stylesheet links into <head> when this theme is active.
     *
     * @param \\core\\hook\\output\\before_standard_head_html_generation $hook
     * @return void
     */
    public static function before_standard_head_html_generation(
        \\core\\hook\\output\\before_standard_head_html_generation $hook
    ): void {
        global $PAGE;
        if (!isset($PAGE) || !($PAGE instanceof \\moodle_page) || $PAGE->theme->name !== '${slug}') {
            return;
        }
        $hook->add_html(
${linkLines}
        );
    }
}
`;
}

function generateExecutableFooterJs(config: ThemeConfig): string {
  const js = config.jsFeatures;
  return `// This file is part of Moodle - http://moodle.org/
// Loaded automatically via $THEME->javascripts_footer in config.php (zero build step required).
(function() {
    'use strict';
    function initBoostEnhancements() {
        var tools = document.createElement('div');
        tools.className = 'boost-floating-tools';
        tools.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1050;display:flex;gap:6px;flex-wrap:wrap;';
${
  js.focusMode
    ? `
        var focusBtn = document.createElement('button');
        focusBtn.type = 'button';
        focusBtn.className = 'btn btn-sm btn-dark shadow-sm';
        focusBtn.textContent = 'Focus Mode';
        focusBtn.addEventListener('click', function() {
            document.body.classList.toggle('boost-focus-mode');
        });
        tools.appendChild(focusBtn);
`
    : ''
}${
  js.accessibilityBar
    ? `
        var a11yBtn = document.createElement('button');
        a11yBtn.type = 'button';
        a11yBtn.className = 'btn btn-sm btn-secondary shadow-sm';
        a11yBtn.textContent = 'High Contrast';
        a11yBtn.addEventListener('click', function() {
            document.body.classList.toggle('boost-high-contrast');
        });
        tools.appendChild(a11yBtn);
`
    : ''
}${
  js.backToTop
    ? `
        var topBtn = document.createElement('button');
        topBtn.type = 'button';
        topBtn.className = 'btn btn-sm btn-primary shadow-sm';
        topBtn.textContent = '↑ Top';
        topBtn.addEventListener('click', function() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
        tools.appendChild(topBtn);
`
    : ''
}${
  js.stickyNavbarShadow
    ? `
        window.addEventListener('scroll', function() {
            var nav = document.querySelector('.navbar.fixed-top');
            if (nav) {
                nav.classList.toggle('shadow', window.scrollY > 8);
            }
        });
`
    : ''
}
        if (tools.children.length > 0 && document.body) {
            document.body.appendChild(tools);
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBoostEnhancements);
    } else {
        initBoostEnhancements();
    }
})();
`;
}

function generateEnhancementsJs(config: ThemeConfig): string {
  const js = config.jsFeatures;
  return `// This file is part of Moodle - http://moodle.org/
// AMD module: theme_${config.meta.slug}/enhancements
// Compile with grunt amd in Moodle dev environment if modifying.

export const init = () => {
    const tools = document.createElement('div');
    tools.className = 'boost-floating-tools';
    tools.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1050;display:flex;gap:6px;';
${
  js.focusMode
    ? `
    const focusBtn = document.createElement('button');
    focusBtn.type = 'button';
    focusBtn.className = 'btn btn-sm btn-dark shadow-sm';
    focusBtn.textContent = 'Focus Mode';
    focusBtn.addEventListener('click', () => {
        document.body.classList.toggle('boost-focus-mode');
    });
    tools.appendChild(focusBtn);
`
    : ''
}${
  js.accessibilityBar
    ? `
    const a11yBtn = document.createElement('button');
    a11yBtn.type = 'button';
    a11yBtn.className = 'btn btn-sm btn-secondary shadow-sm';
    a11yBtn.textContent = 'High Contrast';
    a11yBtn.addEventListener('click', () => {
        document.body.classList.toggle('boost-high-contrast');
    });
    tools.appendChild(a11yBtn);
`
    : ''
}${
  js.backToTop
    ? `
    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'btn btn-sm btn-primary shadow-sm';
    topBtn.textContent = '↑ Top';
    topBtn.addEventListener('click', () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
    });
    tools.appendChild(topBtn);
`
    : ''
}${
  js.stickyNavbarShadow
    ? `
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar.fixed-top');
        if (nav) {
            nav.classList.toggle('shadow', window.scrollY > 8);
        }
    });
`
    : ''
}
    if (tools.children.length > 0) {
        document.body.appendChild(tools);
    }
};
`;
}

export function generatePluginFiles(config: ThemeConfig): GeneratedFile[] {
  const slugError = validateSlug(config.meta.slug);
  if (slugError) {
    throw new Error(`Invalid theme slug: ${slugError}`);
  }

  const slug = config.meta.slug;
  const version = /^\d{10}$/.test(config.meta.version) ? config.meta.version : '2026121700';
  const requires = /^\d{10}$/.test(config.meta.moodleRequires)
    ? config.meta.moodleRequires
    : '2025041400';

  const removedNavPhp = config.boostConfig.removedPrimaryNavItems
    .map((item) => `'${item}'`)
    .join(', ');

  const unaddablePhp =
    config.boostConfig.unaddableBlocks.length > 0
      ? `$THEME->unaddableblocks = '${config.boostConfig.unaddableBlocks.join(',')}';\n`
      : '';
  const requiredBlocksPhp =
    config.boostConfig.requiredBlocks.length > 0
      ? `$THEME->requiredblocks = '${config.boostConfig.requiredBlocks.join(',')}';\n`
      : '';
  const editorSheetsPhp = config.boostConfig.includeEditorSheet ? "['editor']" : '[]';
  const iconSystemPhp = config.phpExtensions.generateIconSystem
    ? `$THEME->iconsystem = '\\\\theme_${slug}\\\\output\\\\icon_system_fontawesome';\n`
    : '';
  const activityHeaderPhp =
    config.boostConfig.activityHeaderHideDescription ||
    config.boostConfig.activityHeaderHideCompletion
      ? `$THEME->activityheaderconfig = [\n    'notitle' => false,\n    'nocompletion' => ${config.boostConfig.activityHeaderHideCompletion ? 'true' : 'false'},\n    'nodescription' => ${config.boostConfig.activityHeaderHideDescription ? 'true' : 'false'},\n];\n`
      : '';

  const extraRegions = config.boostConfig.extraBlockRegions;
  const layoutsPhpBlock =
    extraRegions.length > 0
      ? (() => {
          const allRegions = ['side-pre', ...extraRegions].map((r) => `'${r}'`).join(', ');
          const targetLayouts = ['standard', 'course', 'incourse', 'mydashboard', 'frontpage'];
          const entries = targetLayouts
            .map(
              (layout) => `    '${layout}' => [
        'file' => 'drawers.php',
        'regions' => [${allRegions}],
        'defaultregion' => 'side-pre',
    ],`,
            )
            .join('\n');
          return `\n$THEME->layouts = [\n${entries}\n];\n`;
        })()
      : '';

  const versionPhp = `<?php
// This file is part of Moodle - http://moodle.org/
//
// Generated by Moodle 5+ Boost Theme Studio.

defined('MOODLE_INTERNAL') || die();

/** @var stdClass $plugin */
$plugin->version   = ${version};
$plugin->requires  = ${requires}; // Moodle 5.0+
$plugin->component = 'theme_${slug}';
$plugin->release   = '1.0.0';
$plugin->maturity  = MATURITY_STABLE;
$plugin->dependencies = [
    'theme_boost' => ${requires},
];
`;

  const anyJsFeature = Object.values(config.jsFeatures).some(Boolean);
  const jsFooterPhp = anyJsFeature ? `$THEME->javascripts_footer = ['enhancements'];\n` : '';

  const configPhp = `<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

$THEME->name = '${slug}';
$THEME->sheets = [];
$THEME->editor_sheets = ${editorSheetsPhp};
$THEME->parents = ['boost'];
$THEME->enable_dock = false;
$THEME->yuicssmodules = [];
$THEME->rendererfactory = 'theme_overridden_renderer_factory';
$THEME->addblockposition = BLOCK_ADDBLOCK_POSITION_FLATNAV;
$THEME->haseditswitch = ${config.boostConfig.hasEditSwitch ? 'true' : 'false'};
$THEME->usescourseindex = ${config.boostConfig.usesCourseIndex ? 'true' : 'false'};
$THEME->removedprimarynavitems = [${removedNavPhp}];
${jsFooterPhp}${unaddablePhp}${requiredBlocksPhp}${iconSystemPhp}${activityHeaderPhp}${layoutsPhpBlock}
$THEME->scss = function($theme) {
    return theme_${slug}_get_main_scss_content($theme);
};
$THEME->prescsscallback = 'theme_${slug}_get_pre_scss';
$THEME->extrascsscallback = 'theme_${slug}_get_extra_scss';
`;

  const hasAdminSettings = config.adminSettings.enabled;
  const adminPreScssSnippet = hasAdminSettings
    ? `
    if (!empty($theme->settings->brandcolor)) {
        $scss .= "\\n\\$primary: " . $theme->settings->brandcolor . ";\\n";
    }
    if (!empty($theme->settings->scsspre)) {
        $scss .= "\\n" . $theme->settings->scsspre . "\\n";
    }`
    : '';

  const adminExtraScssSnippet = hasAdminSettings
    ? `
    if (!empty($theme->settings->scss)) {
        $scss .= "\\n" . $theme->settings->scss . "\\n";
    }`
    : '';

  const needsPluginfile =
    hasAdminSettings &&
    (config.adminSettings.includeLogoUpload || config.adminSettings.includeLoginBgUpload);

  const pluginfileAreas: string[] = [];
  if (config.adminSettings.includeLogoUpload) pluginfileAreas.push("'logo'");
  if (config.adminSettings.includeLoginBgUpload) pluginfileAreas.push("'loginbgimage'");

  const pluginfilePhp = needsPluginfile
    ? `
/**
 * Serves uploaded theme files (logo, login background image).
 */
function theme_${slug}_pluginfile($course, $cm, $context, $filearea, $args, $forcedownload, array $options = []) {
    if ($context->contextlevel == CONTEXT_SYSTEM && in_array($filearea, [${pluginfileAreas.join(', ')}])) {
        $theme = theme_config::load('${slug}');
        return $theme->setting_file_serve($filearea, $args, $forcedownload, $options);
    }
    send_file_not_found();
}
`
    : '';

  const libPhp = `<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

/**
 * Returns the main SCSS content by inheriting Boost's default preset.
 *
 * @param theme_config $theme
 * @return string
 */
function theme_${slug}_get_main_scss_content($theme) {
    global $CFG;
    return file_get_contents($CFG->dirroot . '/theme/boost/scss/preset/default.scss');
}

/**
 * Injects pre-compilation Bootstrap 5 and Moodle SCSS variables.
 *
 * @param theme_config $theme
 * @return string
 */
function theme_${slug}_get_pre_scss($theme) {
    global $CFG;
    $path = $CFG->dirroot . '/theme/${slug}/scss/pre.scss';
    $scss = file_exists($path) ? file_get_contents($path) : '';${adminPreScssSnippet}
    return $scss;
}

/**
 * Appends post-compilation SCSS/CSS overrides.
 *
 * @param theme_config $theme
 * @return string
 */
function theme_${slug}_get_extra_scss($theme) {
    global $CFG;
    $path = $CFG->dirroot . '/theme/${slug}/scss/post.scss';
    $scss = file_exists($path) ? file_get_contents($path) : '';${adminExtraScssSnippet}
    return $scss;
}
${pluginfilePhp}`;

  const regionStrings = extraRegions
    .map((r) => `$string['region-${r}'] = '${phpEscapeSingle(REGION_LABELS[r])}';`)
    .join('\n');

  const extraAdminStrings: string[] = [];
  if (hasAdminSettings) {
    extraAdminStrings.push(
      `$string['configtitle'] = '${phpEscapeSingle(config.meta.displayName || slug)}';`,
      `$string['generalsettings'] = 'General settings';`,
      `$string['advancedsettings'] = 'Advanced settings';`,
      `$string['brandcolor'] = 'Brand colour';`,
      `$string['brandcolor_desc'] = 'Override the primary accent colour compiled into Bootstrap 5.';`,
      `$string['rawscsspre'] = 'Raw initial SCSS';`,
      `$string['rawscsspre_desc'] = 'SCSS variable overrides injected before compilation.';`,
      `$string['rawscss'] = 'Raw SCSS';`,
      `$string['rawscss_desc'] = 'Custom CSS or SCSS rules appended at the end of the stylesheet.';`,
    );
    if (config.adminSettings.includeLogoUpload) {
      extraAdminStrings.push(
        `$string['logo'] = 'Site logo';`,
        `$string['logo_desc'] = 'Upload a custom logo for the theme header.';`,
      );
    }
    if (config.adminSettings.includeLoginBgUpload) {
      extraAdminStrings.push(
        `$string['loginbgimage'] = 'Login page background image';`,
        `$string['loginbgimage_desc'] = 'Upload a background image for the login screen.';`,
      );
    }
    if (config.adminSettings.includeAnnouncementBanner) {
      extraAdminStrings.push(
        `$string['bannerenabled'] = 'Enable announcement banner';`,
        `$string['bannerenabled_desc'] = 'Display a site-wide announcement banner at the top of pages.';`,
        `$string['bannertext'] = 'Announcement banner text';`,
        `$string['bannertext_desc'] = 'Message shown inside the site-wide announcement banner.';`,
      );
    }
    if (config.adminSettings.includeFooterSettings) {
      extraAdminStrings.push(
        `$string['footernote'] = 'Footer note';`,
        `$string['footernote_desc'] = 'Custom copyright or organizational note displayed in the footer.';`,
        `$string['privacyurl'] = 'Privacy policy URL';`,
        `$string['privacyurl_desc'] = 'Link to your organization privacy policy.';`,
        `$string['imprinturl'] = 'Imprint / Legal URL';`,
        `$string['imprinturl_desc'] = 'Link to your imprint or legal notice page.';`,
      );
    }
  }

  const langPhp = `<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

$string['pluginname'] = '${phpEscapeSingle(config.meta.displayName || slug)}';
$string['choosereadme'] = '${phpEscapeSingle(config.meta.description || 'Boost child theme for Moodle 5+.')}';
$string['privacy:metadata'] = 'The ${phpEscapeSingle(config.meta.displayName || slug)} theme does not store any personal data.';
$string['region-side-pre'] = 'Right';
${regionStrings}
${extraAdminStrings.join('\n')}
`;

  const files: GeneratedFile[] = [
    { path: `${slug}/version.php`, content: versionPhp },
    { path: `${slug}/config.php`, content: configPhp },
    { path: `${slug}/lib.php`, content: libPhp },
    { path: `${slug}/classes/privacy/provider.php`, content: generatePrivacyProviderPhp(slug) },
    { path: `${slug}/lang/en/theme_${slug}.php`, content: langPhp },
    { path: `${slug}/scss/pre.scss`, content: generatePreScss(config) },
    { path: `${slug}/scss/post.scss`, content: generatePostScss(config) },
  ];

  if (hasAdminSettings) {
    files.push({ path: `${slug}/settings.php`, content: generateSettingsPhp(config) });
  }
  const fontUrls = Array.from(
    new Set([getActiveWebfontUrl(config), getHeadingsWebfontUrl(config)].filter(Boolean)),
  );
  if (fontUrls.length > 0) {
    files.push({ path: `${slug}/db/hooks.php`, content: generateHooksPhp(slug) });
    files.push({
      path: `${slug}/classes/hook_callbacks.php`,
      content: generateHookCallbacksPhp(slug, fontUrls),
    });
  }
  if (config.boostConfig.includeEditorSheet) {
    files.push({ path: `${slug}/style/editor.css`, content: generateEditorCss(config) });
  }
  if (config.boostConfig.generateMobileCss) {
    files.push({ path: `${slug}/style/mobile.css`, content: generateMobileCss(config) });
  }
  if (config.phpExtensions.generateCoreRenderer) {
    files.push({
      path: `${slug}/classes/output/core_renderer.php`,
      content: generateCoreRendererPhp(config),
    });
  }
  if (config.phpExtensions.generateIconSystem) {
    files.push({
      path: `${slug}/classes/output/icon_system_fontawesome.php`,
      content: generateIconSystemPhp(config),
    });
  }

  if (anyJsFeature) {
    files.push({
      path: `${slug}/javascript/enhancements.js`,
      content: generateExecutableFooterJs(config),
    });
    files.push({
      path: `${slug}/amd/src/enhancements.js`,
      content: generateEnhancementsJs(config),
    });
  }

  // Bundle uploaded branding assets as real binary files in pix/
  const assetEntries: Array<[string, string]> = [
    ['logo', config.assets.logoDataUrl],
    ['compactlogo', config.assets.compactLogoDataUrl],
    ['favicon', config.assets.faviconDataUrl],
    ['loginbg', config.assets.loginBgDataUrl],
    ['screenshot', config.assets.screenshotDataUrl],
  ];
  for (const [baseName, dataUrl] of assetEntries) {
    if (!dataUrl) continue;
    const parsed = parseDataUrl(dataUrl);
    if (parsed) {
      files.push({
        path: `${slug}/pix/${baseName}.${parsed.ext}`,
        content: parsed.base64,
        encoding: 'base64',
      });
    }
  }

  // Include only modified or newly added Mustache templates, and bundle any referenced Lucide SVGs into pix_core/lucide/
  const referencedLucideIcons = new Set<string>();
  Object.entries(config.templates).forEach(([key, content]) => {
    const isCustom = !(key in DEFAULT_TEMPLATES);
    const isModified = !isCustom && content !== DEFAULT_TEMPLATES[key];
    if (isCustom || isModified) {
      files.push({
        path: `${slug}/templates/${key}.mustache`,
        content,
      });
      for (const match of content.matchAll(/lucide\/([a-z0-9-]+)/g)) {
        if (match[1] in ICON_PACK) {
          referencedLucideIcons.add(match[1]);
        }
      }
    }
  });

  for (const iconName of Array.from(referencedLucideIcons).sort()) {
    files.push({
      path: `${slug}/pix_core/lucide/${iconName}.svg`,
      content: `${renderIconSvg(iconName, 24)}\n`,
    });
  }

  return files;
}

export async function buildPluginZip(config: ThemeConfig): Promise<Blob> {
  const files = generatePluginFiles(config);
  const zip = new JSZip();
  files.forEach((file) => {
    if (file.encoding === 'base64') {
      zip.file(file.path, file.content, { base64: true });
    } else {
      zip.file(file.path, file.content);
    }
  });
  return zip.generateAsync({ type: 'blob' });
}
