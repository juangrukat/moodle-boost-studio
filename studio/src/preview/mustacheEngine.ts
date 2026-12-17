import Mustache from 'mustache';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?raw';
import {
  DEFAULT_TEMPLATES,
  PrimaryNavKey,
  ThemeConfig,
  WEBFONT_CATALOG,
} from '../schema/themeConfig';
import {
  bsColorContrast,
  ensureReadableLink,
  getSurfaceColors,
  shadeColor,
  tintColor,
} from './colorMath';
import { renderIconSvg } from './iconPack';

export type PreviewPage =
  | 'frontpage'
  | 'course'
  | 'activity'
  | 'catalog'
  | 'gradebook'
  | 'dashboard'
  | 'login'
  | 'overlays'
  | 'kitchensink';
export type ColorMode = 'light' | 'dark';

const MOODLE_STRINGS: Record<string, string> = {
  sitenavigation: 'Site navigation',
  editmode: 'Edit mode',
  notifications: 'Notifications',
  loggedinas: 'You are logged in as',
  help: 'Help & documentation',
  dataretentionsummary: 'Data retention summary',
  accessibility: 'Accessibility',
  courseindex: 'Course index',
  content: 'Course content',
  blocks: 'Blocks',
  loginto: 'Sign in to your learning portal',
  username: 'Username or email',
  password: 'Password',
  login: 'Log in',
  forgotten: 'Lost password?',
};

function renderPixIcon(raw: string): string {
  const parts = raw.split(',').map((s) => s.trim());
  const iconName = parts[0] || 'help-circle';
  const alt = parts[2] || '';
  return renderIconSvg(iconName, 18, alt);
}

const STUDIO_PREVIEW_PARTIALS: Record<string, string> = {
  'theme_boost/head': `{{{ output.doctype }}}
<html {{{ output.htmlattributes }}}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{{ output.page_title }}}</title>
  {{{ output.standard_head_html }}}
</head>`,
  'core/local/toast/wrapper': '',
  'theme_boost/primary-drawer-mobile': '',
  'core/primarymoremenu': `<ul class="nav more-nav navbar-nav">
  {{#primarynavitems}}
    <li class="nav-item">
      <a class="nav-link text-nowrap {{#isactive}}active fw-semibold{{/isactive}}" href="{{{url}}}">{{{text}}}</a>
    </li>
  {{/primarynavitems}}
</ul>`,
  'core/secondarymoremenu': `<ul class="nav nav-tabs border-0">
  {{#secondarynavitems}}
    <li class="nav-item">
      <a class="nav-link {{#active}}active{{/active}}" href="#{{id}}">{{label}}</a>
    </li>
  {{/secondarynavitems}}
</ul>`,
  'core/user_menu': `<div class="usermenu d-flex align-items-center gap-2 ps-2 border-start">
  <span class="avatar rounded-circle text-bg-primary d-inline-flex align-items-center justify-content-center fw-semibold" style="width:32px;height:32px;font-size:0.8rem;">{{userinitials}}</span>
  <span class="small d-none d-md-inline">{{userfullname}}</span>
</div>`,
};

export function renderMoodleMustache(
  templateKey: string,
  templates: Record<string, string>,
  context: Record<string, unknown>,
): { html: string; error: string | null } {
  const resolvedTemplates = {
    ...STUDIO_PREVIEW_PARTIALS,
    ...DEFAULT_TEMPLATES,
    ...templates,
  };
  const source = resolvedTemplates[templateKey];
  if (source === undefined) {
    return { html: '', error: `Template "${templateKey}" not found.` };
  }

  const enrichedContext: Record<string, unknown> = {
    ...context,
    str: () => (text: string, render: (t: string) => string) => {
      const rendered = render(text).trim();
      const key = rendered.split(',')[0].trim();
      return MOODLE_STRINGS[key] ?? key;
    },
    pix: () => (text: string, render: (t: string) => string) => {
      return renderPixIcon(render(text));
    },
    js: () => () => '',
  };

  try {
    const html = Mustache.render(source, enrichedContext, resolvedTemplates);
    return { html, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { html: '', error: message };
  }
}

function hexToRgbTriplet(hex: string): string {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '15, 108, 191';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export function getActiveWebfontUrl(config: ThemeConfig): string {
  if (config.assets.webfont === 'custom') {
    return config.assets.customFontCssUrl.trim();
  }
  return WEBFONT_CATALOG[config.assets.webfont]?.cssUrl ?? '';
}

export function getHeadingsWebfontUrl(config: ThemeConfig): string {
  const hf = config.tokens.headingsFont;
  if (!hf || hf === 'inherit' || hf === 'system') return '';
  return WEBFONT_CATALOG[hf]?.cssUrl ?? '';
}

export function buildLayoutStyleCss(config: ThemeConfig): string {
  const ls = config.layoutStyles;
  const rules: string[] = [];

  if (!ls.showBreadcrumbs) {
    rules.push(`nav[aria-label="breadcrumb"], .breadcrumb { display: none !important; }`);
  }

  if (ls.loginStyle === 'glass') {
    rules.push(`
.login-container.card {
  background-color: rgba(255, 255, 255, 0.78) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.45) !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14) !important;
}
[data-bs-theme="dark"] .login-container.card {
  background-color: rgba(24, 28, 36, 0.78) !important;
  border-color: rgba(255, 255, 255, 0.12) !important;
}`);
  } else if (ls.loginStyle === 'split') {
    rules.push(`
.login-wrapper {
  justify-content: flex-end !important;
  padding: 0 !important;
  background: linear-gradient(125deg, var(--bs-primary) 0%, #0f172a 100%) !important;
}
.login-container.card {
  max-width: 500px !important;
  min-height: 100vh;
  border-radius: 0 !important;
  border: none !important;
  display: flex;
  justify-content: center;
}`);
  }

  if (ls.courseSectionStyle === 'cards') {
    rules.push(`
.course-content .card {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  border-width: 1px;
}`);
  } else if (ls.courseSectionStyle === 'accent-border') {
    rules.push(`
.course-content .card {
  border-left: 4px solid var(--bs-primary) !important;
}`);
  } else if (ls.courseSectionStyle === 'compact') {
    rules.push(`
.course-content .activity-item {
  padding: 0.5rem 0.75rem !important;
}
.course-content .activityiconcontainer {
  width: 34px;
  height: 34px;
  font-size: 0.72rem;
}`);
  }

  if (ls.activityIconShape === 'circle') {
    rules.push(`.activityiconcontainer { border-radius: 999px !important; }`);
  } else if (ls.activityIconShape === 'square') {
    rules.push(`.activityiconcontainer { border-radius: 0 !important; }`);
  } else if (ls.activityIconShape === 'subtle') {
    rules.push(`
.activityiconcontainer {
  background-color: transparent !important;
  border: 2px solid currentColor;
}
.activityiconcontainer.assessment { color: var(--activity-assessment-bg); }
.activityiconcontainer.collaboration { color: var(--activity-collaboration-bg); }
.activityiconcontainer.communication { color: var(--activity-communication-bg); }
.activityiconcontainer.content { color: var(--activity-content-bg); }
.activityiconcontainer.administration { color: var(--activity-administration-bg); }`);
  }

  if (ls.secondaryNavStyle === 'pills') {
    rules.push(`
.secondary-navigation {
  border-bottom: none !important;
}
.secondary-navigation .nav-tabs {
  gap: 6px;
}
.secondary-navigation .nav-link {
  border: none !important;
  border-radius: 999px !important;
  padding: 0.35rem 0.9rem;
}
.secondary-navigation .nav-link.active {
  background-color: var(--bs-primary) !important;
  color: var(--bs-primary-contrast, #fff) !important;
}`);
  }

  if (ls.footerStyle === 'columns') {
    rules.push(`
#page-footer {
  padding-top: 2.25rem !important;
  padding-bottom: 2.25rem !important;
  background-color: var(--boost-drawer-bg);
}`);
  }

  return rules.join('\n');
}

export function buildPreviewCss(config: ThemeConfig, colorMode: ColorMode): string {
  const t = config.tokens;
  const d = config.darkTokens;
  const radius = t.enableRounded ? t.borderRadius : '0px';
  const cardRadius = t.enableRounded ? t.cardBorderRadius : '0px';
  const btnRadius = t.enableRounded ? t.btnBorderRadius : '0px';
  const inputRadius = t.enableRounded ? t.inputBorderRadius : '0px';
  const shadow = t.enableShadows ? '0 0.25rem 0.75rem rgba(0, 0, 0, 0.08)' : 'none';
  const navShadow = t.navbarShadow ? '0 2px 10px rgba(0, 0, 0, 0.08)' : 'none';

  // Exact Bootstrap 5 color-contrast, shade-color, and tint-color math
  const primaryContrast = bsColorContrast(t.primary);
  const primaryHover = shadeColor(t.primary, 15);
  const primarySubtle = tintColor(t.primary, 80);
  const successContrast = bsColorContrast(t.success);
  const infoContrast = bsColorContrast(t.info);
  const warningContrast = bsColorContrast(t.warning);
  const dangerContrast = bsColorContrast(t.danger);
  const infoAlertBg = colorMode === 'light' ? tintColor(t.info, 82) : shadeColor(t.info, 72);
  const warningAlertBg =
    colorMode === 'light' ? tintColor(t.warning, 82) : shadeColor(t.warning, 72);
  const successAlertBg =
    colorMode === 'light' ? tintColor(t.success, 82) : shadeColor(t.success, 72);
  const dangerAlertBg =
    colorMode === 'light' ? tintColor(t.danger, 82) : shadeColor(t.danger, 72);

  const headingsStack =
    t.headingsFont !== 'inherit' && WEBFONT_CATALOG[t.headingsFont]
      ? WEBFONT_CATALOG[t.headingsFont].stack
      : 'inherit';

  // Surface-aware foreground & muted colors so nested containers always stay readable
  const activeHeroBg = colorMode === 'light' ? t.loginBg : d.loginBgDark;
  const activeCardBg = colorMode === 'light' ? t.cardBg : d.cardBgDark;
  const activeDrawerBg = colorMode === 'light' ? t.drawerBg : d.drawerBgDark;
  const activeHeaderBg = colorMode === 'light' ? t.headerBannerBg : d.cardBgDark;
  const activeModalBg = colorMode === 'light' ? t.modalBg : d.cardBgDark;
  const activeDropdownBg = colorMode === 'light' ? t.dropdownBg : d.cardBgDark;
  const activePopoverBg = colorMode === 'light' ? t.popoverBg : d.cardBgDark;

  const heroSurface = getSurfaceColors(activeHeroBg);
  const heroLink = ensureReadableLink(
    colorMode === 'light' ? t.linkColor : d.linkColorDark,
    activeHeroBg,
  );
  const headerLink = ensureReadableLink(
    colorMode === 'light' ? t.linkColor : d.linkColorDark,
    activeHeaderBg,
  );
  const cardSurface = getSurfaceColors(activeCardBg);
  const drawerSurface = getSurfaceColors(activeDrawerBg);
  const headerSurface = getSurfaceColors(activeHeaderBg);
  const modalSurface = getSurfaceColors(activeModalBg);
  const dropdownSurface = getSurfaceColors(activeDropdownBg);
  const popoverSurface = getSurfaceColors(activePopoverBg);

  const surfaceVars =
    colorMode === 'light'
      ? `
  --bs-body-bg: ${t.bodyBg};
  --bs-body-color: ${t.bodyColor};
  --bs-link-color: ${t.linkColor};
  --bs-link-color-rgb: ${hexToRgbTriplet(t.linkColor)};
  --boost-navbar-bg: ${t.navbarBg};
  --boost-navbar-color: ${t.navbarColor};
  --boost-drawer-bg: ${t.drawerBg};
  --boost-login-bg: ${t.loginBg};
  --boost-card-bg: ${t.cardBg};
  --boost-card-border: ${t.cardBorderColor};
  --boost-header-banner-bg: ${t.headerBannerBg};
  --boost-input-border: ${t.inputBorderColor};
  --boost-table-striped-bg: ${t.tableStripedBg};
  --boost-table-hover-bg: ${t.tableHoverBg};
  --boost-table-border: ${t.tableBorderColor};
  --boost-courseindex-active-bg: ${t.courseIndexActiveBg};
  --boost-modal-bg: ${t.modalBg};
  --boost-modal-radius: ${t.modalBorderRadius};
  --boost-dropdown-bg: ${t.dropdownBg};
  --boost-dropdown-hover-bg: ${t.dropdownHoverBg};
  --boost-popover-bg: ${t.popoverBg};
  --boost-tooltip-bg: ${t.tooltipBg};`
      : `
  --bs-body-bg: ${d.bodyBgDark};
  --bs-body-color: ${d.bodyColorDark};
  --bs-link-color: ${d.linkColorDark};
  --bs-link-color-rgb: ${hexToRgbTriplet(d.linkColorDark)};
  --bs-border-color: ${d.borderColorDark};
  --boost-navbar-bg: ${d.navbarBgDark};
  --boost-navbar-color: ${d.navbarColorDark};
  --boost-drawer-bg: ${d.drawerBgDark};
  --boost-login-bg: ${d.loginBgDark};
  --boost-card-bg: ${d.cardBgDark};
  --boost-card-border: ${d.cardBorderColorDark};
  --boost-header-banner-bg: ${d.cardBgDark};
  --boost-input-border: ${d.borderColorDark};
  --boost-table-striped-bg: rgba(255, 255, 255, 0.03);
  --boost-table-hover-bg: rgba(255, 255, 255, 0.06);
  --boost-table-border: ${d.borderColorDark};
  --boost-courseindex-active-bg: rgba(${hexToRgbTriplet(t.primary)}, 0.24);
  --boost-modal-bg: ${d.cardBgDark};
  --boost-modal-radius: ${t.modalBorderRadius};
  --boost-dropdown-bg: ${d.cardBgDark};
  --boost-dropdown-hover-bg: rgba(255, 255, 255, 0.08);
  --boost-popover-bg: ${d.cardBgDark};
  --boost-tooltip-bg: #000000;`;

  const loginBgImageRule = config.assets.loginBgDataUrl
    ? `
.login-wrapper {
  background-image: url("${config.assets.loginBgDataUrl}");
  background-size: cover;
  background-position: center;
}`
    : '';

  return `
:root, [data-bs-theme="${colorMode}"] {
  --bs-primary: ${t.primary};
  --bs-primary-rgb: ${hexToRgbTriplet(t.primary)};
  --bs-primary-contrast: ${primaryContrast};
  --bs-primary-bg-subtle: ${primarySubtle};
  --bs-secondary: ${t.secondary};
  --bs-secondary-rgb: ${hexToRgbTriplet(t.secondary)};
  --bs-success: ${t.success};
  --bs-success-rgb: ${hexToRgbTriplet(t.success)};
  --bs-info: ${t.info};
  --bs-info-rgb: ${hexToRgbTriplet(t.info)};
  --bs-warning: ${t.warning};
  --bs-warning-rgb: ${hexToRgbTriplet(t.warning)};
  --bs-danger: ${t.danger};
  --bs-danger-rgb: ${hexToRgbTriplet(t.danger)};
  --bs-body-font-family: ${t.fontFamily};
  --bs-font-monospace: ${t.fontFamilyMonospace};
  --bs-body-font-size: ${t.fontSizeBase};
  --bs-body-line-height: ${t.lineHeightBase};
  --bs-border-radius: ${radius};
  --bs-border-radius-sm: ${radius};
  --bs-border-radius-lg: ${radius};
  --bs-focus-ring-width: ${t.focusRingWidth};
  --bs-focus-ring-color: rgba(${hexToRgbTriplet(t.focusRingColor)}, 0.35);
  --boost-spacer: ${t.spacer};
  --boost-card-radius: ${cardRadius};
  --boost-card-shadow: ${shadow};
  --boost-btn-radius: ${btnRadius};
  --boost-btn-weight: ${t.btnFontWeight};
  --boost-input-radius: ${inputRadius};
  --boost-navbar-height: ${t.navbarHeight};
  --boost-navbar-shadow: ${navShadow};
  --boost-content-maxwidth: ${t.courseContentMaxWidth};
  --boost-drawer-left-width: ${t.drawerLeftWidth};
  --boost-drawer-right-width: ${t.drawerRightWidth};
  --activity-assessment-bg: ${t.activityAssessmentBg};
  --activity-collaboration-bg: ${t.activityCollaborationBg};
  --activity-communication-bg: ${t.activityCommunicationBg};
  --activity-content-bg: ${t.activityContentBg};
  --activity-administration-bg: ${t.activityAdministrationBg};
  ${surfaceVars}
}

body {
  font-family: var(--bs-body-font-family);
  font-size: var(--bs-body-font-size);
  line-height: var(--bs-body-line-height);
}
code, pre {
  font-family: var(--bs-font-monospace);
}
h1, h2, h3, h4, h5, h6, .h1, .h2, .h3, .h4, .h5, .h6 {
  font-family: ${headingsStack};
  font-weight: ${t.headingsFontWeight};
}
:focus-visible {
  outline: 2px solid ${t.focusRingColor};
  outline-offset: 2px;
}
.btn {
  border-radius: var(--boost-btn-radius);
  font-weight: var(--boost-btn-weight);
}
.btn-primary {
  --bs-btn-color: ${primaryContrast};
  --bs-btn-bg: ${t.primary};
  --bs-btn-border-color: ${t.primary};
  --bs-btn-hover-color: ${primaryContrast};
  --bs-btn-hover-bg: ${primaryHover};
  --bs-btn-hover-border-color: ${primaryHover};
  --bs-btn-active-bg: ${primaryHover};
  --bs-btn-active-color: ${primaryContrast};
}
.btn-success { --bs-btn-color: ${successContrast}; --bs-btn-bg: ${t.success}; --bs-btn-border-color: ${t.success}; }
.btn-info { --bs-btn-color: ${infoContrast}; --bs-btn-bg: ${t.info}; --bs-btn-border-color: ${t.info}; }
.btn-warning { --bs-btn-color: ${warningContrast}; --bs-btn-bg: ${t.warning}; --bs-btn-border-color: ${t.warning}; }
.btn-danger { --bs-btn-color: ${dangerContrast}; --bs-btn-bg: ${t.danger}; --bs-btn-border-color: ${t.danger}; }
.alert-info { --bs-alert-bg: ${infoAlertBg}; --bs-alert-border-color: ${t.info}; }
.alert-warning { --bs-alert-bg: ${warningAlertBg}; --bs-alert-border-color: ${t.warning}; }
.alert-success { --bs-alert-bg: ${successAlertBg}; --bs-alert-border-color: ${t.success}; }
.alert-danger { --bs-alert-bg: ${dangerAlertBg}; --bs-alert-border-color: ${t.danger}; }
.form-control, .form-select {
  border-color: var(--boost-input-border);
  border-radius: var(--boost-input-radius);
}
.form-control:focus, .form-select:focus {
  border-color: ${t.focusRingColor};
  box-shadow: 0 0 0 var(--bs-focus-ring-width) var(--bs-focus-ring-color);
}
.table {
  --bs-table-striped-bg: var(--boost-table-striped-bg);
  --bs-table-hover-bg: var(--boost-table-hover-bg);
  --bs-table-border-color: var(--boost-table-border);
}
.modal-content {
  background-color: var(--boost-modal-bg);
  border-radius: var(--boost-modal-radius);
  color: ${modalSurface.text};
  --bs-body-color: ${modalSurface.text};
  --bs-heading-color: ${modalSurface.text};
  --bs-secondary-color: ${modalSurface.muted};
}
.dropdown-menu {
  background-color: var(--boost-dropdown-bg);
  --bs-dropdown-link-color: ${dropdownSurface.text};
  --bs-dropdown-link-hover-color: ${dropdownSurface.text};
  --bs-dropdown-link-hover-bg: var(--boost-dropdown-hover-bg);
}
.popover {
  background-color: var(--boost-popover-bg);
  color: ${popoverSurface.text};
  --bs-popover-body-color: ${popoverSurface.text};
  --bs-popover-header-color: ${popoverSurface.text};
}
.boost-tooltip-sample {
  background-color: var(--boost-tooltip-bg);
  color: #ffffff;
  border-radius: var(--bs-border-radius-sm);
  padding: 0.3rem 0.6rem;
  font-size: 0.78rem;
  display: inline-block;
}
.text-bg-primary {
  background-color: ${t.primary} !important;
  color: ${primaryContrast} !important;
}
.boost-navbar {
  min-height: var(--boost-navbar-height);
  background-color: var(--boost-navbar-bg);
  color: var(--boost-navbar-color);
  box-shadow: var(--boost-navbar-shadow);
  transition: box-shadow 0.2s ease;
}
.boost-navbar.is-scrolled {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);
}
.boost-navbar .navbar-brand,
.boost-navbar .nav-link {
  color: var(--boost-navbar-color);
}
.boost-navbar .nav-link.active {
  color: var(--bs-primary);
}
.boost-full-header {
  background-color: var(--boost-header-banner-bg);
  color: ${headerSurface.text};
  --bs-body-color: ${headerSurface.text};
  --bs-heading-color: ${headerSurface.text};
  --bs-secondary-color: ${headerSurface.muted};
  --bs-link-color: ${headerLink};
}
.boost-full-header a:not(.btn):not(.dropdown-item) {
  color: ${headerLink};
}
.drawer-left {
  width: var(--boost-drawer-left-width);
  flex-shrink: 0;
  background-color: var(--boost-drawer-bg);
  color: ${drawerSurface.text};
  --bs-body-color: ${drawerSurface.text};
  --bs-secondary-color: ${drawerSurface.muted};
}
.drawer-left .nav-link.active {
  background-color: var(--boost-courseindex-active-bg) !important;
}
.drawer-right {
  width: var(--boost-drawer-right-width);
  flex-shrink: 0;
  background-color: var(--boost-drawer-bg);
  color: ${drawerSurface.text};
  --bs-body-color: ${drawerSurface.text};
  --bs-secondary-color: ${drawerSurface.muted};
}
.boost-content-wrap {
  max-width: var(--boost-content-maxwidth);
  padding: calc(var(--boost-spacer) * 1.5) !important;
}
.card {
  background-color: var(--boost-card-bg);
  border-color: var(--boost-card-border);
  border-radius: var(--boost-card-radius);
  box-shadow: var(--boost-card-shadow);
  color: ${cardSurface.text};
  --bs-body-color: ${cardSurface.text};
  --bs-heading-color: ${cardSurface.text};
  --bs-secondary-color: ${cardSurface.muted};
}
.login-wrapper,
.frontpage-hero {
  background-color: var(--boost-login-bg);
  color: ${heroSurface.text};
  --bs-body-color: ${heroSurface.text};
  --bs-heading-color: ${heroSurface.text};
  --bs-secondary-color: ${heroSurface.muted};
  --bs-link-color: ${heroLink};
  --bs-link-hover-color: ${heroSurface.text};
}
.login-wrapper a:not(.btn):not(.dropdown-item),
.login-wrapper .btn-link,
.frontpage-hero a:not(.btn):not(.dropdown-item),
.frontpage-hero .btn-link {
  color: ${heroLink};
}
.login-wrapper .form-control,
.login-wrapper .form-select,
.frontpage-hero .form-control,
.frontpage-hero .form-select {
  background-color: var(--boost-card-bg);
  color: ${cardSurface.text};
}
.frontpage-hero .btn-outline-secondary {
  --bs-btn-color: ${heroSurface.text};
  --bs-btn-border-color: ${heroSurface.muted};
  --bs-btn-hover-bg: ${heroSurface.text};
  --bs-btn-hover-color: ${activeHeroBg};
}
${loginBgImageRule}
.border-dashed {
  border-style: dashed !important;
}
.activityiconcontainer {
  width: 44px;
  height: 44px;
  border-radius: var(--bs-border-radius);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
}
.activityiconcontainer.assessment { background-color: var(--activity-assessment-bg); }
.activityiconcontainer.collaboration { background-color: var(--activity-collaboration-bg); }
.activityiconcontainer.communication { background-color: var(--activity-communication-bg); }
.activityiconcontainer.content { background-color: var(--activity-content-bg); }
.activityiconcontainer.administration { background-color: var(--activity-administration-bg); }

/* Layout & Style Variants */
${buildLayoutStyleCss(config)}

/* Interactive JS feature styles */
body.boost-focus-mode .drawer-left,
body.boost-focus-mode .drawer-right,
body.boost-focus-mode .boost-navbar {
  display: none !important;
}
body.boost-focus-mode #page {
  padding-top: 12px !important;
}
body.boost-high-contrast {
  filter: contrast(1.25);
}
.boost-floating-tools {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1050;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.boost-inspect-hover {
  outline: 2px dashed #4f8cff !important;
  outline-offset: 2px !important;
  cursor: crosshair !important;
}

/* User Post SCSS/CSS */
${config.postScss}
`;
}

const SAMPLE_COURSES = [
  {
    id: '101',
    category: 'Computer Science',
    fullname: 'CS101 · Modern Web Architecture',
    summary: 'Design scalable, accessible interfaces using Bootstrap 5 and Moodle Mustache templates.',
    bannerbg: 'linear-gradient(135deg, var(--bs-primary), var(--bs-info))',
    instructor: 'Dr. Maya Lin',
    hasprogress: true,
    progress: 72,
  },
  {
    id: '204',
    category: 'Product Design',
    fullname: 'DES204 · Design Systems in Practice',
    summary: 'Build cohesive tokens, typography ramps, and dark mode themes for learning portals.',
    bannerbg: 'linear-gradient(135deg, var(--activity-collaboration-bg), var(--activity-assessment-bg))',
    instructor: 'Prof. Sam Ortiz',
    hasprogress: true,
    progress: 45,
  },
  {
    id: '310',
    category: 'Data & Analytics',
    fullname: 'DAT310 · Learning Analytics Essentials',
    summary: 'Turn learner engagement metrics into actionable improvements for course design.',
    bannerbg: 'linear-gradient(135deg, var(--activity-communication-bg), var(--activity-administration-bg))',
    instructor: 'Dr. Priya Nair',
    hasprogress: false,
    progress: 0,
  },
];

function getCourseMainContent(): string {
  return `
<div class="course-content d-flex flex-column gap-3">
  <div class="card">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2 class="h5 mb-0">Week 1 — Foundations &amp; Setup</h2>
        <span class="badge text-bg-success">Completed</span>
      </div>
      <div class="d-flex flex-column gap-2">
        <div class="activity-item border rounded p-3 d-flex align-items-center gap-3">
          <div class="activityiconcontainer content">${renderIconSvg('file-text', 20, 'Document')}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">Course Syllabus &amp; Schedule</div>
            <div class="small text-body-secondary">Resource · PDF guide</div>
          </div>
          <span class="badge text-bg-light border">Done</span>
        </div>
        <div class="activity-item border rounded p-3 d-flex align-items-center gap-3">
          <div class="activityiconcontainer communication">${renderIconSvg('message-square', 20, 'Forum')}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">Announcements &amp; Q&amp;A Forum</div>
            <div class="small text-body-secondary">Communication · 4 unread posts</div>
          </div>
          <button class="btn btn-sm btn-outline-primary">Open</button>
        </div>
        <div class="activity-item border rounded p-3 d-flex align-items-center gap-3">
          <div class="activityiconcontainer assessment">${renderIconSvg('clipboard-check', 20, 'Quiz')}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">Diagnostic Quiz</div>
            <div class="small text-body-secondary">Assessment · Due Friday 23:59</div>
          </div>
          <button class="btn btn-sm btn-primary">Attempt quiz</button>
        </div>
        <div class="activity-item border rounded p-3 d-flex align-items-center gap-3">
          <div class="activityiconcontainer collaboration">${renderIconSvg('book-open', 20, 'Glossary')}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">Group Project Glossary</div>
            <div class="small text-body-secondary">Collaboration · 12 entries</div>
          </div>
          <span class="badge text-bg-info">Open</span>
        </div>
        <div class="activity-item border rounded p-3 d-flex align-items-center gap-3">
          <div class="activityiconcontainer administration">${renderIconSvg('bar-chart', 20, 'Feedback')}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">Course Feedback Survey</div>
            <div class="small text-body-secondary">Administration · Optional</div>
          </div>
          <span class="badge text-bg-warning">Pending</span>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function getOverlaysMainContent(templates: Record<string, string>): { html: string; error: string | null } {
  const modalBody = `
    <div class="mb-3">
      <input type="search" class="form-control" placeholder="Search activities and resources...">
    </div>
    <div class="row g-2">
      <div class="col-6 col-md-4">
        <div class="border rounded p-2 d-flex align-items-center gap-2">
          <div class="activityiconcontainer assessment" style="width:36px;height:36px;font-size:0.7rem;">QUZ</div>
          <div class="small fw-semibold">Quiz</div>
        </div>
      </div>
      <div class="col-6 col-md-4">
        <div class="border rounded p-2 d-flex align-items-center gap-2">
          <div class="activityiconcontainer collaboration" style="width:36px;height:36px;font-size:0.7rem;">ASN</div>
          <div class="small fw-semibold">Assignment</div>
        </div>
      </div>
      <div class="col-6 col-md-4">
        <div class="border rounded p-2 d-flex align-items-center gap-2">
          <div class="activityiconcontainer communication" style="width:36px;height:36px;font-size:0.7rem;">FRM</div>
          <div class="small fw-semibold">Forum</div>
        </div>
      </div>
      <div class="col-6 col-md-4">
        <div class="border rounded p-2 d-flex align-items-center gap-2">
          <div class="activityiconcontainer content" style="width:36px;height:36px;font-size:0.7rem;">PAG</div>
          <div class="small fw-semibold">Page</div>
        </div>
      </div>
      <div class="col-6 col-md-4">
        <div class="border rounded p-2 d-flex align-items-center gap-2">
          <div class="activityiconcontainer administration" style="width:36px;height:36px;font-size:0.7rem;">FDB</div>
          <div class="small fw-semibold">Feedback</div>
        </div>
      </div>
    </div>`;

  const modalRes = renderMoodleMustache('core/modal', templates, {
    title: 'Add an activity or resource (core/modal)',
    body: modalBody,
    primaryaction: 'Add selected',
  });
  if (modalRes.error) return { html: '', error: modalRes.error };

  return {
    html: `
<div class="overlays-showcase d-flex flex-column gap-4">
  <div>
    <div class="small text-uppercase fw-semibold text-body-secondary mb-2">Moodle Modal Dialog (core/modal.mustache)</div>
    ${modalRes.html}
  </div>

  <div class="row g-4">
    <div class="col-md-6">
      <div class="small text-uppercase fw-semibold text-body-secondary mb-2">User Menu Dropdown</div>
      <div class="dropdown-menu d-block position-static shadow-sm w-100">
        <a class="dropdown-item" href="#profile">Profile</a>
        <a class="dropdown-item" href="#grades">Grades</a>
        <a class="dropdown-item" href="#calendar">Calendar</a>
        <a class="dropdown-item active" href="#prefs">Preferences</a>
        <hr class="dropdown-divider">
        <a class="dropdown-item text-danger" href="#logout">Log out</a>
      </div>
    </div>

    <div class="col-md-6">
      <div class="small text-uppercase fw-semibold text-body-secondary mb-2">Popover, Tooltip &amp; Toast</div>
      <div class="popover position-static shadow-sm mw-100 mb-3">
        <h3 class="popover-header">Footer Help Popover (?)</h3>
        <div class="popover-body small">
          Contact site support, view Moodle documentation, or reset user tour on this page.
        </div>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
        <span class="boost-tooltip-sample">Tooltip: Mark as done</span>
      </div>
      <div class="toast show w-100" role="status" aria-live="polite">
        <div class="toast-header">
          <strong class="me-auto">Moodle Notification</strong>
          <small>Just now</small>
          <button type="button" class="btn-close" aria-label="Close"></button>
        </div>
        <div class="toast-body small">Changes saved successfully.</div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-header fw-semibold">Special Layout Preview — Maintenance / Popup Window</div>
    <div class="card-body text-center py-4">
      <span class="badge text-bg-warning mb-2">pagelayout-maintenance</span>
      <h2 class="h5 mb-2">Site undergoing scheduled maintenance</h2>
      <p class="small text-body-secondary mb-0">
        This minimal layout inherits your typography, card surfaces, and primary accent without top navigation or drawers.
      </p>
    </div>
  </div>
</div>`,
    error: null,
  };
}

function getKitchenSinkMainContent(): string {
  return `
<div class="kitchen-sink d-flex flex-column gap-4">
  <div class="card">
    <div class="card-header fw-semibold">Buttons &amp; Auto-Contrast States</div>
    <div class="card-body d-flex flex-wrap gap-2">
      <button class="btn btn-primary">Primary</button>
      <button class="btn btn-secondary">Secondary</button>
      <button class="btn btn-success">Success</button>
      <button class="btn btn-info">Info</button>
      <button class="btn btn-warning">Warning</button>
      <button class="btn btn-danger">Danger</button>
      <button class="btn btn-outline-primary">Outline Primary</button>
      <button class="btn btn-primary" disabled>Disabled</button>
    </div>
  </div>

  <div class="card">
    <div class="card-header fw-semibold">Alerts (Bootstrap 5 Tint/Shade Math)</div>
    <div class="card-body d-flex flex-column gap-2">
      <div class="alert alert-info mb-0 py-2">Info alert — course announcements and hints.</div>
      <div class="alert alert-success mb-0 py-2">Success alert — submission recorded.</div>
      <div class="alert alert-warning mb-0 py-2">Warning alert — quiz closes in 10 minutes.</div>
      <div class="alert alert-danger mb-0 py-2">Danger alert — required field missing.</div>
    </div>
  </div>

  <div class="card">
    <div class="card-header fw-semibold">Form Inputs, Validation &amp; Focus Ring</div>
    <div class="card-body row g-3">
      <div class="col-md-4">
        <label class="form-label">Default Input</label>
        <input type="text" class="form-control" value="Click to test focus ring">
      </div>
      <div class="col-md-4">
        <label class="form-label">Valid Input</label>
        <input type="text" class="form-control is-valid" value="Looks good">
      </div>
      <div class="col-md-4">
        <label class="form-label">Invalid Input</label>
        <input type="text" class="form-control is-invalid" value="Required field">
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-header fw-semibold">Badges, Progress &amp; Activity Icons</div>
    <div class="card-body d-flex flex-column gap-3">
      <div class="d-flex flex-wrap gap-2">
        <span class="badge text-bg-primary">Primary</span>
        <span class="badge text-bg-success">Completed</span>
        <span class="badge text-bg-info">In progress</span>
        <span class="badge text-bg-warning">Due soon</span>
        <span class="badge text-bg-danger">Overdue</span>
      </div>
      <div class="progress" style="height: 10px;">
        <div class="progress-bar" style="width: 68%;"></div>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <div class="activityiconcontainer assessment">ASS</div>
        <div class="activityiconcontainer collaboration">COL</div>
        <div class="activityiconcontainer communication">COM</div>
        <div class="activityiconcontainer content">CNT</div>
        <div class="activityiconcontainer administration">ADM</div>
      </div>
    </div>
  </div>
</div>`;
}

function getDashboardMainContent(templates: Record<string, string>): { html: string; error: string | null } {
  const renderedCards: string[] = [];
  for (const course of SAMPLE_COURSES.slice(0, 2)) {
    const res = renderMoodleMustache('core_course/coursecard', templates, course);
    if (res.error) return { html: '', error: res.error };
    renderedCards.push(`<div class="col-md-6">${res.html}</div>`);
  }
  return {
    html: `
<div class="d-flex flex-column gap-4">
  <div class="alert alert-info mb-0 d-flex justify-content-between align-items-center">
    <div><strong>Upcoming deadline:</strong> Diagnostic Quiz closes in 2 days.</div>
    <button class="btn btn-sm btn-primary">Go to activity</button>
  </div>
  <div class="row g-3 dashboard-card-deck">
    ${renderedCards.join('\n')}
  </div>
</div>`,
    error: null,
  };
}

function buildInteractiveToolsHtml(config: ThemeConfig, inspectMode: boolean): string {
  const js = config.jsFeatures;
  const buttons: string[] = [];
  if (js.focusMode) {
    buttons.push(
      `<button type="button" class="btn btn-sm btn-dark shadow-sm" onclick="document.body.classList.toggle('boost-focus-mode')">Focus Mode</button>`,
    );
  }
  if (js.accessibilityBar) {
    buttons.push(
      `<div class="btn-group btn-group-sm shadow-sm" role="group" aria-label="Accessibility">` +
        `<button type="button" class="btn btn-secondary" onclick="document.documentElement.style.fontSize='90%'">A-</button>` +
        `<button type="button" class="btn btn-secondary" onclick="document.documentElement.style.fontSize='100%'">A</button>` +
        `<button type="button" class="btn btn-secondary" onclick="document.documentElement.style.fontSize='115%'">A+</button>` +
        `<button type="button" class="btn btn-secondary" onclick="document.body.classList.toggle('boost-high-contrast')">Contrast</button>` +
        `</div>`,
    );
  }
  if (js.backToTop) {
    buttons.push(
      `<button type="button" class="btn btn-sm btn-primary shadow-sm" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑ Top</button>`,
    );
  }

  const stickyScript = js.stickyNavbarShadow
    ? `<script>window.addEventListener('scroll',function(){var n=document.querySelector('.boost-navbar');if(n){n.classList.toggle('is-scrolled',window.scrollY>8);}});</script>`
    : '';

  const inspectScript = inspectMode
    ? `<script>
(function(){
  var targets = [
    ['.boost-navbar', 'theme_boost/navbar'],
    ['#page-footer', 'theme_boost/footer'],
    ['#page-header', 'core/full_header'],
    ['.login-container', 'core/loginform'],
    ['.modal-content', 'core/modal'],
    ['.dashboard-card', 'core_course/coursecard'],
    ['.activityiconcontainer', 'visual:activity'],
    ['.table', 'visual:components'],
    ['.btn', 'visual:components'],
    ['.card', 'visual:components'],
    ['.drawer-left', 'theme_boost/drawers'],
    ['.drawer-right', 'theme_boost/drawers']
  ];
  function matchTarget(el){
    for (var i=0;i<targets.length;i++){
      var found = el.closest(targets[i][0]);
      if (found) return { el: found, id: targets[i][1] };
    }
    return null;
  }
  var lastEl = null;
  document.addEventListener('mouseover', function(e){
    if (lastEl) lastEl.classList.remove('boost-inspect-hover');
    var m = matchTarget(e.target);
    if (m) { m.el.classList.add('boost-inspect-hover'); lastEl = m.el; }
  });
  document.addEventListener('click', function(e){
    var m = matchTarget(e.target);
    if (m) {
      e.preventDefault();
      e.stopPropagation();
      window.parent.postMessage({ type: 'boost-inspect', target: m.id }, '*');
    }
  }, true);
})();
</script>`
    : '';

  return `${buttons.length ? `<div class="boost-floating-tools">${buttons.join('')}</div>` : ''}${stickyScript}${inspectScript}`;
}

export function buildPreviewDocument(
  page: PreviewPage,
  config: ThemeConfig,
  colorMode: ColorMode,
  inspectMode = false,
): { htmlDoc: string; error: string | null } {
  const allPrimaryNav: Array<{ key: PrimaryNavKey; text: string; url: string; isactive: boolean }> = [
    { key: 'home', text: 'Home', url: '#home', isactive: page === 'frontpage' || page === 'catalog' },
    { key: 'myhome', text: 'Dashboard', url: '#dashboard', isactive: page === 'dashboard' },
    {
      key: 'courses',
      text: 'My courses',
      url: '#courses',
      isactive: page === 'course' || page === 'activity' || page === 'gradebook',
    },
    { key: 'siteadminnode', text: 'Site administration', url: '#admin', isactive: page === 'kitchensink' },
  ];

  const primarynavitems = allPrimaryNav.filter(
    (item) => !config.boostConfig.removedPrimaryNavItems.includes(item.key),
  );

  const fontUrls = Array.from(
    new Set([getActiveWebfontUrl(config), getHeadingsWebfontUrl(config)].filter(Boolean)),
  );
  const webfontLinks = fontUrls
    .map((u) => `<link rel="stylesheet" href="${u.replace(/"/g, '&quot;')}" />`)
    .join('\n  ');
  const customCss = buildPreviewCss(config, colorMode);
  const interactiveTools = buildInteractiveToolsHtml(config, inspectMode);

  const bannerHtml =
    config.adminSettings.enabled &&
    config.adminSettings.includeAnnouncementBanner &&
    config.adminSettings.defaultBannerText.trim()
      ? `<div class="alert alert-${config.adminSettings.defaultBannerTone} rounded-0 text-center py-2 mb-0 small" style="position:relative;z-index:1040;margin-top:${page === 'login' ? '0' : 'var(--boost-navbar-height, 60px)'};">${config.adminSettings.defaultBannerText}</div>`
      : '';

  const editSwitchHtml = config.boostConfig.hasEditSwitch
    ? `<div class="form-check form-switch form-check-reverse mb-0 me-2 text-nowrap d-flex align-items-center gap-2"><input class="form-check-input" type="checkbox" role="switch" id="boost-edit-switch"><label class="form-check-label small" for="boost-edit-switch">Edit mode</label></div>`
    : '';
  const notifHtml = `<button type="button" class="btn btn-sm btn-outline-secondary rounded-circle d-inline-flex align-items-center justify-content-center" style="width:32px;height:32px;" aria-label="Notifications">${renderIconSvg('bell', 15, 'Notifications')}</button>`;
  const standardHeadHtml = `${webfontLinks}\n  <style>${bootstrapCss}</style>\n  <style>${customCss}</style>`;

  const navbarLogoUrl = config.assets.compactLogoDataUrl || config.assets.logoDataUrl;
  const sharedContext = {
    sitename: config.meta.displayName || 'Moodle Academy',
    config: { homeurl: '#home', wwwroot: '#' },
    bodyattributes: `class="pagelayout-${page}"`,
    output: {
      doctype: '<!doctype html>',
      htmlattributes: `lang="en" data-bs-theme="${colorMode}"`,
      page_title: config.meta.displayName || 'Moodle Academy',
      standard_head_html: standardHeadHtml,
      standard_top_of_body_html: bannerHtml,
      should_display_navbar_logo: Boolean(navbarLogoUrl),
      get_compact_logo_url: navbarLogoUrl,
      edit_switch: editSwitchHtml,
      colour_mode_menu: '',
      navbar_plugin_output: notifHtml,
      login_info: 'You are logged in as <strong>Alex Rivera</strong>',
      standard_footer_html: '',
      standard_end_of_body_html: interactiveTools,
      standard_after_main_region_html: '',
      debug_footer_html: '',
      course_content_header: '',
      course_content_footer: '',
      activity_navigation: '',
      full_header: '',
      main_content: '',
    },
    primarymoremenu: true,
    usermenu: true,
    primarynavitems,
    showeditswitch: config.boostConfig.hasEditSwitch,
    userinitials: 'JK',
    userfullname: 'Alex Rivera',
  };

  let bodyHtml = '';
  let renderError: string | null = null;
  let isFullHtmlDocument = false;

  if (page === 'login') {
    const res = renderMoodleMustache('core/loginform', config.templates, sharedContext);
    bodyHtml = res.html;
    renderError = res.error;
  } else if (page === 'frontpage') {
    const res = renderMoodleMustache('theme_boost/frontpage', config.templates, {
      ...sharedContext,
      featuredcourses: SAMPLE_COURSES.map((c) => ({ ...c, hasprogress: false })),
    });
    bodyHtml = res.html;
    renderError = res.error;
  } else {
    let maincontent = getCourseMainContent();
    if (page === 'dashboard') {
      const dash = getDashboardMainContent(config.templates);
      maincontent = dash.html;
      if (dash.error) renderError = dash.error;
    } else if (page === 'activity') {
      const res = renderMoodleMustache('mod_quiz/attempt_summary', config.templates, sharedContext);
      maincontent = res.html;
      if (res.error) renderError = res.error;
    } else if (page === 'catalog') {
      const res = renderMoodleMustache('core_course/coursecatalog', config.templates, {
        ...sharedContext,
        catalogcourses: SAMPLE_COURSES.map((c) => ({ ...c, hasprogress: false })),
      });
      maincontent = res.html;
      if (res.error) renderError = res.error;
    } else if (page === 'gradebook') {
      const res = renderMoodleMustache('gradereport_user/user_report', config.templates, sharedContext);
      maincontent = res.html;
      if (res.error) renderError = res.error;
    } else if (page === 'overlays') {
      const ov = getOverlaysMainContent(config.templates);
      maincontent = ov.html;
      if (ov.error) renderError = ov.error;
    } else if (page === 'kitchensink') {
      maincontent = getKitchenSinkMainContent();
    }

    if (!renderError) {
      const extraRegions = config.boostConfig.extraBlockRegions;
      const inCourseContext = page === 'course' || page === 'activity' || page === 'gradebook';
      const pageMeta: Record<
        Exclude<PreviewPage, 'login' | 'frontpage'>,
        {
          title: string;
          subtitle: string;
          action: string;
          breadcrumbs: Array<{ label: string; active: boolean }>;
          activeTab: string;
        }
      > = {
        course: {
          title: 'CS101: Modern Web Architecture',
          subtitle: 'Fall Semester · Dr. Maya Lin',
          action: 'Course settings',
          breadcrumbs: [
            { label: 'My courses', active: false },
            { label: 'CS101', active: true },
          ],
          activeTab: 'course',
        },
        activity: {
          title: 'Diagnostic Quiz — Attempt 1',
          subtitle: 'CS101 · In-course activity (pagelayout-incourse)',
          action: 'Finish attempt',
          breadcrumbs: [
            { label: 'My courses', active: false },
            { label: 'CS101', active: false },
            { label: 'Diagnostic Quiz', active: true },
          ],
          activeTab: 'course',
        },
        catalog: {
          title: 'Course Catalog',
          subtitle: 'Browse all categories (pagelayout-coursecategory)',
          action: 'Request a course',
          breadcrumbs: [
            { label: 'Home', active: false },
            { label: 'Courses', active: true },
          ],
          activeTab: '',
        },
        gradebook: {
          title: 'Grades & Settings',
          subtitle: 'CS101 · Report table & standard form controls',
          action: 'Export grades',
          breadcrumbs: [
            { label: 'My courses', active: false },
            { label: 'CS101', active: false },
            { label: 'Grades', active: true },
          ],
          activeTab: 'grades',
        },
        dashboard: {
          title: 'Dashboard',
          subtitle: '',
          action: 'Customise this page',
          breadcrumbs: [{ label: 'Dashboard', active: true }],
          activeTab: '',
        },
        overlays: {
          title: 'Popups, Modals & Overlays',
          subtitle: 'Activity Chooser modal, dropdowns, popovers, tooltips, toasts, and maintenance windows',
          action: 'Preview action',
          breadcrumbs: [
            { label: 'Site administration', active: false },
            { label: 'Popups & Overlays', active: true },
          ],
          activeTab: '',
        },
        kitchensink: {
          title: 'Bootstrap 5 & Moodle Component Kitchen Sink',
          subtitle: 'Verify contrast, focus rings, alerts, badges, and validation states before install',
          action: 'Test action',
          breadcrumbs: [
            { label: 'Site administration', active: false },
            { label: 'Kitchen Sink', active: true },
          ],
          activeTab: '',
        },
      };

      const meta = pageMeta[page];
      const fullHeaderRes = renderMoodleMustache('core/full_header', config.templates, {
        hasbanner: true,
        breadcrumbs: meta.breadcrumbs,
        pagetitle: meta.title,
        pagesubtitle: meta.subtitle,
        headeraction: meta.action,
      });

      const courseIndexHtml =
        inCourseContext && config.boostConfig.usesCourseIndex
          ? `<div class="small text-uppercase fw-semibold text-body-secondary mb-2">Course index</div>
             <nav class="nav flex-column gap-1">
               <a class="nav-link py-1 px-2 rounded active bg-primary-subtle fw-semibold" href="#section-1">Week 1 — Foundations</a>
               <a class="nav-link py-1 px-2 rounded" href="#section-2">Week 2 — Mustache &amp; BS5</a>
               <a class="nav-link py-1 px-2 rounded" href="#section-3">Week 3 — Assessments</a>
               <a class="nav-link py-1 px-2 rounded" href="#section-4">Week 4 — Final Project</a>
             </nav>`
          : '';

      const sidePreBlocksHtml = `
        <div class="card mb-3"><div class="card-body p-3"><h2 class="h6 card-title mb-2">Timeline</h2><p class="card-text small text-body-secondary mb-0">Diagnostic Quiz is due Friday at 23:59.</p></div></div>
        <div class="card mb-3"><div class="card-body p-3"><h2 class="h6 card-title mb-2">Recently accessed</h2><p class="card-text small text-body-secondary mb-0">CS101 · DES204 · Moodle 5 Guide</p></div></div>`;

      const pageContext = {
        ...sharedContext,
        output: {
          ...sharedContext.output,
          page_title: meta.title,
          full_header: fullHeaderRes.html,
          main_content: maincontent,
        },
        courseindex: courseIndexHtml,
        courseindexopen: Boolean(courseIndexHtml),
        hascourseindex: Boolean(courseIndexHtml),
        secondarymoremenu: inCourseContext,
        hassecondarynav: inCourseContext,
        secondarynavitems: [
          { id: 'course', label: 'Course', active: meta.activeTab === 'course' },
          { id: 'settings', label: 'Settings', active: meta.activeTab === 'settings' },
          { id: 'participants', label: 'Participants', active: meta.activeTab === 'participants' },
          { id: 'grades', label: 'Grades', active: meta.activeTab === 'grades' },
        ],
        hasbanner: true,
        breadcrumbs: meta.breadcrumbs,
        pagetitle: meta.title,
        pagesubtitle: meta.subtitle,
        headeraction: meta.action,
        hasabovecontent: extraRegions.includes('above-content'),
        hasbelowcontent: extraRegions.includes('below-content'),
        hasfootertop: extraRegions.includes('footer-top'),
        maincontent,
        addblockbutton: '',
        sidepreblocks: sidePreBlocksHtml,
        hasblocks: page !== 'catalog' && page !== 'kitchensink' && page !== 'overlays',
        blockdraweropen: page !== 'catalog' && page !== 'kitchensink' && page !== 'overlays',
      };
      const res = renderMoodleMustache('theme_boost/drawers', config.templates, pageContext);
      bodyHtml = res.html;
      renderError = res.error;
      isFullHtmlDocument = /<!doctype html>/i.test(bodyHtml);
    }
  }

  if (isFullHtmlDocument) {
    return { htmlDoc: bodyHtml, error: renderError };
  }

  const htmlDoc = `<!doctype html>
<html lang="en" data-bs-theme="${colorMode}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${standardHeadHtml}
</head>
<body class="pagelayout-${page}">
  ${bannerHtml}
  ${bodyHtml}
  ${interactiveTools}
</body>
</html>`;

  return { htmlDoc, error: renderError };
}
