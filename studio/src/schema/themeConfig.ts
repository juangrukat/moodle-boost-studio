import navbarTemplate from '@theme/templates/theme_boost/navbar.mustache?raw';
import footerTemplate from '@theme/templates/theme_boost/footer.mustache?raw';
import drawersTemplate from '@theme/templates/theme_boost/drawers.mustache?raw';
import frontpageTemplate from '@theme/templates/theme_boost/frontpage.mustache?raw';
import loginformTemplate from '@theme/templates/core/loginform.mustache?raw';
import fullHeaderTemplate from '@theme/templates/core/full_header.mustache?raw';
import modalTemplate from '@theme/templates/core/modal.mustache?raw';
import coursecardTemplate from '@theme/templates/core_course/coursecard.mustache?raw';
import coursecatalogTemplate from '@theme/templates/core_course/coursecatalog.mustache?raw';
import attemptSummaryTemplate from '@theme/templates/mod_quiz/attempt_summary.mustache?raw';
import userReportTemplate from '@theme/templates/gradereport_user/user_report.mustache?raw';

export type PrimaryNavKey = 'home' | 'myhome' | 'courses' | 'siteadminnode';
export type ExtraBlockRegionKey = 'above-content' | 'below-content' | 'footer-top';
export type LoginStyle = 'centered' | 'split' | 'glass';
export type CourseSectionStyle = 'default' | 'cards' | 'accent-border' | 'compact';
export type ActivityIconShape = 'rounded' | 'circle' | 'square' | 'subtle';
export type SecondaryNavStyle = 'tabs' | 'pills';
export type FooterStyle = 'minimal' | 'columns';
export type HeadingsFontKey = 'inherit' | Exclude<WebfontKey, 'custom'>;
export type WebfontKey =
  | 'system'
  | 'inter'
  | 'plus-jakarta'
  | 'dm-sans'
  | 'ibm-plex'
  | 'lora'
  | 'custom';

export interface WebfontDefinition {
  label: string;
  stack: string;
  cssUrl: string;
}

export const WEBFONT_CATALOG: Record<Exclude<WebfontKey, 'custom'>, WebfontDefinition> = {
  system: {
    label: 'System UI (Default)',
    stack: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    cssUrl: '',
  },
  inter: {
    label: 'Inter (Google Fonts)',
    stack: '"Inter", system-ui, -apple-system, sans-serif',
    cssUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
  },
  'plus-jakarta': {
    label: 'Plus Jakarta Sans (Google Fonts)',
    stack: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    cssUrl:
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  },
  'dm-sans': {
    label: 'DM Sans (Google Fonts)',
    stack: '"DM Sans", system-ui, -apple-system, sans-serif',
    cssUrl: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap',
  },
  'ibm-plex': {
    label: 'IBM Plex Sans (Google Fonts)',
    stack: '"IBM Plex Sans", system-ui, -apple-system, sans-serif',
    cssUrl:
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap',
  },
  lora: {
    label: 'Lora Serif (Google Fonts)',
    stack: '"Lora", Georgia, "Times New Roman", serif',
    cssUrl: 'https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap',
  },
};

export interface ThemeMeta {
  slug: string;
  displayName: string;
  description: string;
  version: string; // YYYYMMDDXX
  moodleRequires: string; // Moodle 5.0 = 2025041400
}

export interface ThemeTokens {
  // Brand & semantic colors (Bootstrap 5)
  primary: string;
  secondary: string;
  success: string;
  info: string;
  warning: string;
  danger: string;
  // Surfaces & text
  bodyBg: string;
  bodyColor: string;
  linkColor: string;
  navbarBg: string;
  navbarColor: string;
  navbarShadow: boolean;
  drawerBg: string;
  loginBg: string;
  headerBannerBg: string;
  // Component-level BS5 controls
  cardBg: string;
  cardBorderColor: string;
  btnBorderRadius: string;
  btnFontWeight: number;
  inputBorderColor: string;
  inputBorderRadius: string;
  tableStripedBg: string;
  tableHoverBg: string;
  tableBorderColor: string;
  // Overlays: Modals, Dropdowns, Popovers, Tooltips (BS5)
  modalBg: string;
  modalBorderRadius: string;
  dropdownBg: string;
  dropdownHoverBg: string;
  popoverBg: string;
  tooltipBg: string;
  // Typography & spacing
  fontFamily: string;
  headingsFont: HeadingsFontKey;
  fontFamilyMonospace: string;
  fontSizeBase: string;
  lineHeightBase: number;
  headingsFontWeight: number;
  spacer: string;
  // Focus & micro-chrome
  focusRingColor: string;
  focusRingWidth: string;
  courseIndexActiveBg: string;
  // Shape & elevation
  borderRadius: string;
  cardBorderRadius: string;
  enableRounded: boolean;
  enableShadows: boolean;
  // Boost 5 layout widths & heights
  courseContentMaxWidth: string;
  navbarHeight: string;
  drawerLeftWidth: string;
  drawerRightWidth: string;
  // Activity icon purpose colors (Moodle 4+/5+)
  activityAssessmentBg: string;
  activityCollaborationBg: string;
  activityCommunicationBg: string;
  activityContentBg: string;
  activityAdministrationBg: string;
}

export interface DarkModeTokens {
  bodyBgDark: string;
  bodyColorDark: string;
  linkColorDark: string;
  borderColorDark: string;
  navbarBgDark: string;
  navbarColorDark: string;
  drawerBgDark: string;
  cardBgDark: string;
  cardBorderColorDark: string;
  loginBgDark: string;
}

export interface ThemeAssets {
  webfont: WebfontKey;
  customFontCssUrl: string;
  logoDataUrl: string;
  compactLogoDataUrl: string;
  faviconDataUrl: string;
  loginBgDataUrl: string;
  screenshotDataUrl: string;
}

export interface AdminSettingsConfig {
  enabled: boolean;
  includeLogoUpload: boolean;
  includeLoginBgUpload: boolean;
  includeAnnouncementBanner: boolean;
  defaultBannerText: string;
  defaultBannerTone: 'info' | 'warning' | 'primary' | 'success';
  includeFooterSettings: boolean;
  defaultFooterNote: string;
  defaultPrivacyUrl: string;
  defaultImprintUrl: string;
}

export interface IconOverride {
  moodleKey: string;
  faClass: string;
}

export interface PhpExtensionsConfig {
  generateCoreRenderer: boolean;
  addRoleBodyClasses: boolean;
  generateIconSystem: boolean;
  iconOverrides: IconOverride[];
}

export interface JsFeaturesConfig {
  focusMode: boolean;
  backToTop: boolean;
  stickyNavbarShadow: boolean;
  accessibilityBar: boolean;
}

export interface LayoutStylesConfig {
  loginStyle: LoginStyle;
  courseSectionStyle: CourseSectionStyle;
  activityIconShape: ActivityIconShape;
  secondaryNavStyle: SecondaryNavStyle;
  footerStyle: FooterStyle;
  showBreadcrumbs: boolean;
}

export interface BoostConfigFlags {
  hasEditSwitch: boolean;
  usesCourseIndex: boolean;
  removedPrimaryNavItems: PrimaryNavKey[];
  extraBlockRegions: ExtraBlockRegionKey[];
  unaddableBlocks: string[];
  requiredBlocks: string[];
  includeEditorSheet: boolean;
  activityHeaderHideDescription: boolean;
  activityHeaderHideCompletion: boolean;
  generateAdminSettings: boolean; // kept in sync with adminSettings.enabled
  generateMobileCss: boolean;
}

export interface ThemeConfig {
  meta: ThemeMeta;
  tokens: ThemeTokens;
  darkTokens: DarkModeTokens;
  assets: ThemeAssets;
  postScss: string;
  boostConfig: BoostConfigFlags;
  adminSettings: AdminSettingsConfig;
  phpExtensions: PhpExtensionsConfig;
  jsFeatures: JsFeaturesConfig;
  layoutStyles: LayoutStylesConfig;
  templates: Record<string, string>;
}

export const DEFAULT_TEMPLATES: Record<string, string> = {
  'theme_boost/navbar': navbarTemplate,
  'theme_boost/footer': footerTemplate,
  'theme_boost/drawers': drawersTemplate,
  'theme_boost/frontpage': frontpageTemplate,
  'core/full_header': fullHeaderTemplate,
  'core/loginform': loginformTemplate,
  'core/modal': modalTemplate,
  'core_course/coursecard': coursecardTemplate,
  'core_course/coursecatalog': coursecatalogTemplate,
  'mod_quiz/attempt_summary': attemptSummaryTemplate,
  'gradereport_user/user_report': userReportTemplate,
};

export const DEFAULT_TOKENS: ThemeTokens = {
  primary: '#0f6cbf',
  secondary: '#ced4da',
  success: '#357a32',
  info: '#008196',
  warning: '#f0ad4e',
  danger: '#ca3120',
  bodyBg: '#ffffff',
  bodyColor: '#1d2125',
  linkColor: '#0f6cbf',
  navbarBg: '#ffffff',
  navbarColor: '#1d2125',
  navbarShadow: false,
  drawerBg: '#f8f9fa',
  loginBg: '#f4f6f9',
  headerBannerBg: '#f8f9fa',
  cardBg: '#ffffff',
  cardBorderColor: '#dee2e6',
  btnBorderRadius: '0.5rem',
  btnFontWeight: 500,
  inputBorderColor: '#ced4da',
  inputBorderRadius: '0.375rem',
  tableStripedBg: '#f8f9fa',
  tableHoverBg: '#eef4fb',
  tableBorderColor: '#dee2e6',
  modalBg: '#ffffff',
  modalBorderRadius: '0.75rem',
  dropdownBg: '#ffffff',
  dropdownHoverBg: '#f1f5f9',
  popoverBg: '#ffffff',
  tooltipBg: '#1d2125',
  fontFamily: WEBFONT_CATALOG.system.stack,
  headingsFont: 'inherit',
  fontFamilyMonospace: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  fontSizeBase: '0.9375rem',
  lineHeightBase: 1.5,
  headingsFontWeight: 600,
  spacer: '1rem',
  focusRingColor: '#0f6cbf',
  focusRingWidth: '0.25rem',
  courseIndexActiveBg: '#e7f1ff',
  borderRadius: '0.5rem',
  cardBorderRadius: '0.5rem',
  enableRounded: true,
  enableShadows: false,
  courseContentMaxWidth: '830px',
  navbarHeight: '60px',
  drawerLeftWidth: '285px',
  drawerRightWidth: '315px',
  activityAssessmentBg: '#eb66a2',
  activityCollaborationBg: '#f7634d',
  activityCommunicationBg: '#11a676',
  activityContentBg: '#399be2',
  activityAdministrationBg: '#5d63f6',
};

export const DEFAULT_DARK_TOKENS: DarkModeTokens = {
  bodyBgDark: '#121519',
  bodyColorDark: '#e9ecef',
  linkColorDark: '#6ea8fe',
  borderColorDark: '#2e3440',
  navbarBgDark: '#1b1f26',
  navbarColorDark: '#f1f3f5',
  drawerBgDark: '#161a20',
  cardBgDark: '#1c2028',
  cardBorderColorDark: '#2e3440',
  loginBgDark: '#0e1116',
};

export const DEFAULT_ASSETS: ThemeAssets = {
  webfont: 'system',
  customFontCssUrl: '',
  logoDataUrl: '',
  compactLogoDataUrl: '',
  faviconDataUrl: '',
  loginBgDataUrl: '',
  screenshotDataUrl: '',
};

export const DEFAULT_ADMIN_SETTINGS: AdminSettingsConfig = {
  enabled: true,
  includeLogoUpload: true,
  includeLoginBgUpload: false,
  includeAnnouncementBanner: false,
  defaultBannerText: '',
  defaultBannerTone: 'info',
  includeFooterSettings: false,
  defaultFooterNote: '',
  defaultPrivacyUrl: '',
  defaultImprintUrl: '',
};

export const DEFAULT_PHP_EXTENSIONS: PhpExtensionsConfig = {
  generateCoreRenderer: false,
  addRoleBodyClasses: true,
  generateIconSystem: false,
  iconOverrides: [{ moodleKey: 'core:i/notifications', faClass: 'fa-bell' }],
};

export const DEFAULT_JS_FEATURES: JsFeaturesConfig = {
  focusMode: false,
  backToTop: false,
  stickyNavbarShadow: false,
  accessibilityBar: false,
};

export const DEFAULT_LAYOUT_STYLES: LayoutStylesConfig = {
  loginStyle: 'centered',
  courseSectionStyle: 'default',
  activityIconShape: 'rounded',
  secondaryNavStyle: 'tabs',
  footerStyle: 'minimal',
  showBreadcrumbs: true,
};

export const DEFAULT_BOOST_CONFIG: BoostConfigFlags = {
  hasEditSwitch: true,
  usesCourseIndex: true,
  removedPrimaryNavItems: [],
  extraBlockRegions: [],
  unaddableBlocks: [],
  requiredBlocks: [],
  includeEditorSheet: false,
  activityHeaderHideDescription: false,
  activityHeaderHideCompletion: false,
  generateAdminSettings: true,
  generateMobileCss: false,
};

export const DEFAULT_CONFIG: ThemeConfig = {
  meta: {
    slug: 'myboost',
    displayName: 'My Boost Theme',
    description: 'Custom Moodle 5+ child theme based on Boost.',
    version: '2026121700',
    moodleRequires: '2025041400',
  },
  tokens: { ...DEFAULT_TOKENS },
  darkTokens: { ...DEFAULT_DARK_TOKENS },
  assets: { ...DEFAULT_ASSETS },
  postScss: '',
  boostConfig: {
    ...DEFAULT_BOOST_CONFIG,
    removedPrimaryNavItems: [],
    extraBlockRegions: [],
    unaddableBlocks: [],
    requiredBlocks: [],
  },
  adminSettings: { ...DEFAULT_ADMIN_SETTINGS },
  phpExtensions: {
    ...DEFAULT_PHP_EXTENSIONS,
    iconOverrides: [...DEFAULT_PHP_EXTENSIONS.iconOverrides],
  },
  jsFeatures: { ...DEFAULT_JS_FEATURES },
  layoutStyles: { ...DEFAULT_LAYOUT_STYLES },
  templates: { ...DEFAULT_TEMPLATES },
};

export function mergeWithDefaults(partial: Partial<ThemeConfig>): ThemeConfig {
  return {
    meta: { ...DEFAULT_CONFIG.meta, ...(partial.meta ?? {}) },
    tokens: { ...DEFAULT_TOKENS, ...(partial.tokens ?? {}) },
    darkTokens: { ...DEFAULT_DARK_TOKENS, ...(partial.darkTokens ?? {}) },
    assets: { ...DEFAULT_ASSETS, ...(partial.assets ?? {}) },
    postScss: partial.postScss ?? DEFAULT_CONFIG.postScss,
    boostConfig: {
      ...DEFAULT_BOOST_CONFIG,
      ...(partial.boostConfig ?? {}),
      removedPrimaryNavItems: partial.boostConfig?.removedPrimaryNavItems ?? [],
      extraBlockRegions: partial.boostConfig?.extraBlockRegions ?? [],
      unaddableBlocks: partial.boostConfig?.unaddableBlocks ?? [],
      requiredBlocks: partial.boostConfig?.requiredBlocks ?? [],
    },
    adminSettings: {
      ...DEFAULT_ADMIN_SETTINGS,
      ...(partial.adminSettings ?? {}),
    },
    phpExtensions: {
      ...DEFAULT_PHP_EXTENSIONS,
      ...(partial.phpExtensions ?? {}),
      iconOverrides:
        partial.phpExtensions?.iconOverrides ?? [...DEFAULT_PHP_EXTENSIONS.iconOverrides],
    },
    jsFeatures: { ...DEFAULT_JS_FEATURES, ...(partial.jsFeatures ?? {}) },
    layoutStyles: { ...DEFAULT_LAYOUT_STYLES, ...(partial.layoutStyles ?? {}) },
    templates: { ...DEFAULT_TEMPLATES, ...(partial.templates ?? {}) },
  };
}

const RESERVED_SLUGS = new Set(['boost', 'classic', 'theme', 'core', 'standard']);

export function validateSlug(slug: string): string | null {
  if (!slug) {
    return 'Slug is required.';
  }
  if (!/^[a-z][a-z0-9_]*$/.test(slug)) {
    return 'Use lowercase letters, numbers, and underscores only (must start with a letter).';
  }
  if (RESERVED_SLUGS.has(slug)) {
    return `"${slug}" is reserved by Moodle core. Choose a different slug.`;
  }
  if (slug.length > 28) {
    return 'Slug must be 28 characters or fewer.';
  }
  return null;
}

export function validateTemplateKey(key: string): string | null {
  if (!/^[a-z][a-z0-9_]*\/[a-z0-9_/-]+$/.test(key)) {
    return 'Use component/template format, e.g. core/full_header or mod_quiz/attempt_summary.';
  }
  return null;
}

export interface ConfigChangeSummary {
  modifiedTokens: Array<{ key: keyof ThemeTokens; from: unknown; to: unknown }>;
  modifiedDarkTokens: Array<{ key: keyof DarkModeTokens; from: unknown; to: unknown }>;
  modifiedTemplates: string[];
  addedTemplates: string[];
  modifiedFlags: string[];
  bundledAssets: string[];
  enabledJsFeatures: string[];
  hasPostScss: boolean;
}

export function getConfigChanges(config: ThemeConfig): ConfigChangeSummary {
  const modifiedTokens: ConfigChangeSummary['modifiedTokens'] = [];
  (Object.keys(DEFAULT_TOKENS) as Array<keyof ThemeTokens>).forEach((key) => {
    if (config.tokens[key] !== DEFAULT_TOKENS[key]) {
      modifiedTokens.push({ key, from: DEFAULT_TOKENS[key], to: config.tokens[key] });
    }
  });

  const modifiedDarkTokens: ConfigChangeSummary['modifiedDarkTokens'] = [];
  (Object.keys(DEFAULT_DARK_TOKENS) as Array<keyof DarkModeTokens>).forEach((key) => {
    if (config.darkTokens[key] !== DEFAULT_DARK_TOKENS[key]) {
      modifiedDarkTokens.push({ key, from: DEFAULT_DARK_TOKENS[key], to: config.darkTokens[key] });
    }
  });

  const modifiedTemplates: string[] = [];
  const addedTemplates: string[] = [];
  Object.entries(config.templates).forEach(([key, content]) => {
    if (!(key in DEFAULT_TEMPLATES)) {
      addedTemplates.push(key);
    } else if (content !== DEFAULT_TEMPLATES[key]) {
      modifiedTemplates.push(key);
    }
  });

  const modifiedFlags: string[] = [];
  if (config.boostConfig.hasEditSwitch !== DEFAULT_BOOST_CONFIG.hasEditSwitch) {
    modifiedFlags.push(`haseditswitch = ${config.boostConfig.hasEditSwitch}`);
  }
  if (config.boostConfig.usesCourseIndex !== DEFAULT_BOOST_CONFIG.usesCourseIndex) {
    modifiedFlags.push(`usescourseindex = ${config.boostConfig.usesCourseIndex}`);
  }
  if (config.boostConfig.removedPrimaryNavItems.length > 0) {
    modifiedFlags.push(
      `removedprimarynavitems = [${config.boostConfig.removedPrimaryNavItems.join(', ')}]`,
    );
  }
  if (config.boostConfig.extraBlockRegions.length > 0) {
    modifiedFlags.push(
      `extraBlockRegions = [${config.boostConfig.extraBlockRegions.join(', ')}]`,
    );
  }
  if (config.boostConfig.unaddableBlocks.length > 0) {
    modifiedFlags.push(`unaddableblocks = [${config.boostConfig.unaddableBlocks.join(', ')}]`);
  }
  if (config.boostConfig.requiredBlocks.length > 0) {
    modifiedFlags.push(`requiredblocks = [${config.boostConfig.requiredBlocks.join(', ')}]`);
  }
  if (config.boostConfig.includeEditorSheet) {
    modifiedFlags.push('editor_sheets = [editor]');
  }
  if (config.boostConfig.generateMobileCss) {
    modifiedFlags.push('style/mobile.css');
  }
  if (config.phpExtensions.generateCoreRenderer) {
    modifiedFlags.push('classes/output/core_renderer.php');
  }
  if (config.phpExtensions.generateIconSystem) {
    modifiedFlags.push('classes/output/icon_system_fontawesome.php');
  }

  const bundledAssets: string[] = [];
  if (config.assets.webfont !== 'system') bundledAssets.push(`webfont:${config.assets.webfont}`);
  if (config.assets.logoDataUrl) bundledAssets.push('pix/logo');
  if (config.assets.compactLogoDataUrl) bundledAssets.push('pix/compactlogo');
  if (config.assets.faviconDataUrl) bundledAssets.push('pix/favicon');
  if (config.assets.loginBgDataUrl) bundledAssets.push('pix/loginbg');
  if (config.assets.screenshotDataUrl) bundledAssets.push('pix/screenshot');

  const enabledJsFeatures = (Object.keys(config.jsFeatures) as Array<keyof JsFeaturesConfig>).filter(
    (k) => config.jsFeatures[k],
  );

  return {
    modifiedTokens,
    modifiedDarkTokens,
    modifiedTemplates,
    addedTemplates,
    modifiedFlags,
    bundledAssets,
    enabledJsFeatures,
    hasPostScss: config.postScss.trim().length > 0,
  };
}
