import {
  DEFAULT_CONFIG,
  DEFAULT_TEMPLATES,
  mergeWithDefaults,
  ThemeConfig,
  WEBFONT_CATALOG,
} from './themeConfig';
import {
  CANVAS_TEMPLATES,
  CLEAN_UNIVERSITY_TEMPLATES,
  CORPORATE_TEMPLATES,
  HIGH_CONTRAST_TEMPLATES,
  LEARNDASH_TEMPLATES,
  LEARNING_LAB_TEMPLATES,
  MODERN_SAAS_TEMPLATES,
  SOFTR_TEMPLATES,
  TALENTLMS_TEMPLATES,
  TEACH_ON_MARS_TEMPLATES,
} from './presetLayouts';

export interface StarterPreset {
  id: string;
  name: string;
  description: string;
  build: (currentMeta: ThemeConfig['meta']) => ThemeConfig;
}

export const STARTER_PRESETS: StarterPreset[] = [
  {
    id: 'boost-default',
    name: 'Moodle 5 Boost Default',
    description: 'Clean vanilla Boost 5 baseline.',
    build: (meta) => mergeWithDefaults({ ...DEFAULT_CONFIG, meta }),
  },
  {
    id: 'clean-university',
    name: 'Clean University',
    description: 'Deep navy & warm gold academic palette with Lora headings and Focus Mode.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'plus-jakarta' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#1b365d',
          secondary: '#d9a441',
          info: '#2563eb',
          linkColor: '#1b365d',
          navbarBg: '#1b365d',
          navbarColor: '#ffffff',
          navbarShadow: true,
          drawerBg: '#f6f7f9',
          headerBannerBg: '#eef2f7',
          loginBg: '#e9eef5',
          fontFamily: WEBFONT_CATALOG['plus-jakarta'].stack,
          headingsFont: 'lora',
          borderRadius: '0.375rem',
          cardBorderRadius: '0.5rem',
          btnBorderRadius: '0.375rem',
          enableShadows: true,
          courseContentMaxWidth: '920px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0d1321',
          navbarBgDark: '#131c31',
          drawerBgDark: '#111827',
          cardBgDark: '#162033',
          linkColorDark: '#93c5fd',
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...CLEAN_UNIVERSITY_TEMPLATES },
        postScss: `/* Clean University gold active accent & serif headings */
.boost-navbar .nav-link.active {
    color: #f8fafc !important;
    border-bottom: 3px solid #d9a441;
}`,
      }),
  },
  {
    id: 'modern-saas',
    name: 'Modern SaaS',
    description: 'Crisp indigo accent, Inter font, subtle shadows, and rounded pills.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'inter' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#4f46e5',
          secondary: '#e2e8f0',
          success: '#059669',
          info: '#0284c7',
          warning: '#d97706',
          danger: '#dc2626',
          bodyBg: '#f8fafc',
          bodyColor: '#0f172a',
          linkColor: '#4f46e5',
          navbarBg: '#ffffff',
          navbarColor: '#0f172a',
          navbarShadow: true,
          drawerBg: '#ffffff',
          headerBannerBg: '#ffffff',
          loginBg: '#eef2ff',
          cardBg: '#ffffff',
          cardBorderColor: '#e2e8f0',
          fontFamily: WEBFONT_CATALOG.inter.stack,
          borderRadius: '0.625rem',
          cardBorderRadius: '0.75rem',
          btnBorderRadius: '0.5rem',
          btnFontWeight: 600,
          enableShadows: true,
          courseContentMaxWidth: '960px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#09090b',
          navbarBgDark: '#18181b',
          drawerBgDark: '#111114',
          cardBgDark: '#18181b',
          cardBorderColorDark: '#27272a',
          linkColorDark: '#818cf8',
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...MODERN_SAAS_TEMPLATES },
        postScss: `/* Modern SaaS docs-academy polish */
.boost-navbar {
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}
.drawer-left .nav-link.active {
    background-color: #eef2ff !important;
    color: #4f46e5 !important;
}`,
      }),
  },
  {
    id: 'corporate',
    name: 'Corporate Enterprise',
    description:
      'Executive slate & deep teal palette, IBM Plex Sans, split-screen login, and accent-bordered training modules for business L&D.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'ibm-plex' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#0b5563',
          secondary: '#cbd5e1',
          success: '#0f766e',
          info: '#0369a1',
          warning: '#b45309',
          danger: '#b91c1c',
          bodyBg: '#f3f5f7',
          bodyColor: '#111827',
          linkColor: '#0b5563',
          navbarBg: '#111827',
          navbarColor: '#f9fafb',
          navbarShadow: true,
          drawerBg: '#ffffff',
          headerBannerBg: '#ffffff',
          loginBg: '#0f172a',
          cardBg: '#ffffff',
          cardBorderColor: '#dce2e8',
          inputBorderColor: '#cbd5e1',
          tableStripedBg: '#f8fafc',
          tableHoverBg: '#eef6f7',
          tableBorderColor: '#dce2e8',
          fontFamily: WEBFONT_CATALOG['ibm-plex'].stack,
          headingsFont: 'ibm-plex',
          headingsFontWeight: 600,
          borderRadius: '0.375rem',
          cardBorderRadius: '0.5rem',
          btnBorderRadius: '0.375rem',
          btnFontWeight: 600,
          focusRingColor: '#0b5563',
          courseIndexActiveBg: '#e6f4f6',
          enableShadows: true,
          courseContentMaxWidth: '940px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0b1116',
          bodyColorDark: '#e5e7eb',
          linkColorDark: '#5eead4',
          borderColorDark: '#24303c',
          navbarBgDark: '#101820',
          navbarColorDark: '#f9fafb',
          drawerBgDark: '#0e151c',
          cardBgDark: '#131d26',
          cardBorderColorDark: '#24303c',
          loginBgDark: '#090e13',
        },
        layoutStyles: {
          loginStyle: 'split',
          courseSectionStyle: 'accent-border',
          activityIconShape: 'rounded',
          secondaryNavStyle: 'tabs',
          footerStyle: 'columns',
          showBreadcrumbs: true,
        },
        boostConfig: {
          ...DEFAULT_CONFIG.boostConfig,
          includeEditorSheet: true,
        },
        adminSettings: {
          ...DEFAULT_CONFIG.adminSettings,
          enabled: true,
          includeLogoUpload: true,
          includeFooterSettings: true,
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...CORPORATE_TEMPLATES },
        postScss: `/* Corporate Enterprise executive nav accent */
.boost-navbar .nav-link.active {
    color: #5eead4 !important;
    border-bottom: 2px solid #5eead4;
}`,
      }),
  },
  {
    id: 'high-contrast',
    name: 'High-Contrast Accessible',
    description: 'WCAG AAA contrast, IBM Plex Sans, crisp borders, and built-in accessibility bar.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'ibm-plex' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#00449e',
          secondary: '#495057',
          success: '#14532d',
          info: '#0c4a6e',
          warning: '#92400e',
          danger: '#991b1b',
          bodyBg: '#ffffff',
          bodyColor: '#000000',
          linkColor: '#00449e',
          navbarBg: '#ffffff',
          navbarColor: '#000000',
          drawerBg: '#f3f4f6',
          cardBg: '#ffffff',
          cardBorderColor: '#6b7280',
          inputBorderColor: '#374151',
          tableBorderColor: '#6b7280',
          fontFamily: WEBFONT_CATALOG['ibm-plex'].stack,
          fontSizeBase: '1.05rem',
          lineHeightBase: 1.7,
          headingsFontWeight: 700,
          focusRingColor: '#00449e',
          focusRingWidth: '0.3rem',
          borderRadius: '0.25rem',
          cardBorderRadius: '0.25rem',
          btnBorderRadius: '0.25rem',
          btnFontWeight: 700,
          enableShadows: false,
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#000000',
          bodyColorDark: '#ffffff',
          linkColorDark: '#ffd43b',
          borderColorDark: '#9ca3af',
          navbarBgDark: '#0a0a0a',
          navbarColorDark: '#ffffff',
          drawerBgDark: '#0a0a0a',
          cardBgDark: '#111111',
          cardBorderColorDark: '#9ca3af',
          loginBgDark: '#000000',
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: false,
          accessibilityBar: true,
        },
        templates: { ...DEFAULT_TEMPLATES, ...HIGH_CONTRAST_TEMPLATES },
        postScss: `/* High-Contrast WCAG AAA crisp 2px outlines & underlined links */
.card, .activity-item, .form-control, .form-select {
    border-width: 2px !important;
}
a {
    text-decoration: underline !important;
}`,
      }),
  },
  {
    id: 'talentlms',
    name: 'TalentLMS Inspired',
    description:
      'Vibrant training-portal blue navbar, crisp floating white cards, pill navigation, and upbeat orange/teal accents.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'plus-jakarta' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#0e56a4',
          secondary: '#e2e8f0',
          success: '#16a34a',
          info: '#0284c7',
          warning: '#ea580c',
          danger: '#dc2626',
          bodyBg: '#f3f6fa',
          bodyColor: '#1e293b',
          linkColor: '#0e56a4',
          navbarBg: '#0e56a4',
          navbarColor: '#ffffff',
          navbarShadow: true,
          drawerBg: '#ffffff',
          headerBannerBg: '#ffffff',
          loginBg: '#eaf2fc',
          cardBg: '#ffffff',
          cardBorderColor: '#dbe4f0',
          inputBorderColor: '#cbd5e1',
          tableStripedBg: '#f8fafc',
          tableHoverBg: '#eaf2fc',
          tableBorderColor: '#dbe4f0',
          fontFamily: WEBFONT_CATALOG['plus-jakarta'].stack,
          headingsFont: 'plus-jakarta',
          headingsFontWeight: 700,
          borderRadius: '0.625rem',
          cardBorderRadius: '0.875rem',
          btnBorderRadius: '0.5rem',
          btnFontWeight: 600,
          focusRingColor: '#0e56a4',
          courseIndexActiveBg: '#e0eeff',
          enableShadows: true,
          courseContentMaxWidth: '980px',
          navbarHeight: '64px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0b1220',
          navbarBgDark: '#0c2344',
          navbarColorDark: '#ffffff',
          drawerBgDark: '#0f172a',
          cardBgDark: '#152036',
          cardBorderColorDark: '#243554',
          linkColorDark: '#60a5fa',
          loginBgDark: '#08101e',
        },
        layoutStyles: {
          loginStyle: 'centered',
          courseSectionStyle: 'cards',
          activityIconShape: 'rounded',
          secondaryNavStyle: 'pills',
          footerStyle: 'minimal',
          showBreadcrumbs: true,
        },
        jsFeatures: {
          focusMode: false,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...TALENTLMS_TEMPLATES },
        postScss: `/* TalentLMS-inspired crisp portal polish */
.boost-navbar .nav-link.active {
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff !important;
    border-radius: 999px;
    padding-left: 0.9rem;
    padding-right: 0.9rem;
}
.dashboard-card,
.course-content .activity-item {
    transition: transform 0.16s ease, box-shadow 0.16s ease;
}
.dashboard-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(14, 86, 164, 0.12);
}
.boost-full-header {
    border-top: 4px solid #0e56a4 !important;
}
.progress {
    border-radius: 999px;
    overflow: hidden;
}`,
      }),
  },
  {
    id: 'canvas-lms',
    name: 'Canvas LMS Inspired',
    description:
      'Utilitarian academic clarity: dark charcoal-slate nav, crimson active markers, sharp 4px corners, and hairline borders.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'dm-sans' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#b81d24',
          secondary: '#d1d5db',
          success: '#0b874b',
          info: '#0770a3',
          warning: '#b45309',
          danger: '#b81d24',
          bodyBg: '#ffffff',
          bodyColor: '#2d3b45',
          linkColor: '#0770a3',
          navbarBg: '#2d3b45',
          navbarColor: '#ffffff',
          navbarShadow: false,
          drawerBg: '#f5f5f5',
          headerBannerBg: '#ffffff',
          loginBg: '#2d3b45',
          cardBg: '#ffffff',
          cardBorderColor: '#c7cdd1',
          inputBorderColor: '#8b969e',
          tableStripedBg: '#f5f5f5',
          tableHoverBg: '#eef6fa',
          tableBorderColor: '#c7cdd1',
          fontFamily: WEBFONT_CATALOG['dm-sans'].stack,
          headingsFont: 'dm-sans',
          headingsFontWeight: 700,
          borderRadius: '0.25rem',
          cardBorderRadius: '0.25rem',
          btnBorderRadius: '0.25rem',
          inputBorderRadius: '0.25rem',
          btnFontWeight: 600,
          focusRingColor: '#0770a3',
          courseIndexActiveBg: '#ffffff',
          enableShadows: false,
          spacer: '0.75rem',
          courseContentMaxWidth: '1040px',
          drawerLeftWidth: '240px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#161b20',
          bodyColorDark: '#e5e9ed',
          navbarBgDark: '#1f2930',
          navbarColorDark: '#ffffff',
          drawerBgDark: '#1a2228',
          cardBgDark: '#1d262d',
          cardBorderColorDark: '#36434d',
          linkColorDark: '#67c3f3',
          loginBgDark: '#141a1f',
        },
        layoutStyles: {
          loginStyle: 'centered',
          courseSectionStyle: 'compact',
          activityIconShape: 'square',
          secondaryNavStyle: 'tabs',
          footerStyle: 'minimal',
          showBreadcrumbs: true,
        },
        jsFeatures: {
          focusMode: false,
          backToTop: false,
          stickyNavbarShadow: false,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...CANVAS_TEMPLATES },
        postScss: `/* Canvas LMS-inspired Global Left Icon Rail & flat academic style */
.canvas-global-rail {
    width: 72px;
    flex-shrink: 0;
    background-color: #2d3b45;
    color: #ffffff;
}
.canvas-rail-logo {
    width: 44px;
    height: 44px;
    border-radius: 6px;
    background: #b81d24;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}
.canvas-rail-item {
    width: 100%;
    padding: 8px 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    color: #e2e8f0;
    font-size: 0.68rem;
    text-align: center;
}
.canvas-rail-item:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
}
.canvas-rail-item.active {
    background: #ffffff;
    color: #2d3b45 !important;
    font-weight: 700;
}
.canvas-rail-icon {
    font-size: 1rem;
    line-height: 1;
}
.canvas-global-rail img.icon[src*="lucide/"] {
    width: 20px;
    height: 20px;
    margin-right: 0 !important;
    filter: brightness(0) invert(1);
}
.canvas-rail-item.active img.icon[src*="lucide/"] {
    filter: none !important;
}
.canvas-topbar {
    background-color: var(--bs-body-bg);
}
.drawer-left .nav-link.active {
    border-left: 3px solid #b81d24;
    border-radius: 0 !important;
    color: #2d3b45 !important;
    font-weight: 700;
}
.card-header {
    background-color: #f5f5f5;
    border-bottom: 1px solid #c7cdd1;
    text-transform: uppercase;
    font-size: 0.78rem;
    letter-spacing: 0.04em;
}
[data-bs-theme="dark"] .card-header {
    background-color: #232d35;
    border-bottom-color: #36434d;
}`,
      }),
  },
  {
    id: 'the-learning-lab',
    name: 'The Learning Lab Inspired',
    description:
      'Bold creative-agency LMS: obsidian header & hero, editorial Lora serif headings, electric violet accents, and pill CTAs.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'dm-sans' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#6d28d9',
          secondary: '#e5e7eb',
          success: '#059669',
          info: '#0891b2',
          warning: '#d97706',
          danger: '#e11d48',
          bodyBg: '#fafaf9',
          bodyColor: '#141414',
          linkColor: '#6d28d9',
          navbarBg: '#111111',
          navbarColor: '#ffffff',
          navbarShadow: false,
          drawerBg: '#f4f3f1',
          headerBannerBg: '#141414',
          loginBg: '#111111',
          cardBg: '#ffffff',
          cardBorderColor: '#e4e2dd',
          inputBorderColor: '#d4d1cb',
          tableStripedBg: '#f7f6f4',
          tableHoverBg: '#f3eeff',
          tableBorderColor: '#e4e2dd',
          fontFamily: WEBFONT_CATALOG['dm-sans'].stack,
          headingsFont: 'lora',
          headingsFontWeight: 700,
          borderRadius: '0.75rem',
          cardBorderRadius: '1rem',
          btnBorderRadius: '999px',
          btnFontWeight: 600,
          focusRingColor: '#6d28d9',
          courseIndexActiveBg: '#ede9fe',
          enableShadows: true,
          spacer: '1.25rem',
          courseContentMaxWidth: '960px',
          navbarHeight: '68px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0a0a0b',
          bodyColorDark: '#f5f5f4',
          navbarBgDark: '#000000',
          navbarColorDark: '#ffffff',
          drawerBgDark: '#121215',
          cardBgDark: '#16161a',
          cardBorderColorDark: '#2c2b33',
          linkColorDark: '#c4b5fd',
          loginBgDark: '#08080a',
        },
        layoutStyles: {
          loginStyle: 'split',
          courseSectionStyle: 'cards',
          activityIconShape: 'subtle',
          secondaryNavStyle: 'pills',
          footerStyle: 'columns',
          showBreadcrumbs: true,
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...LEARNING_LAB_TEMPLATES },
        postScss: `/* The Learning Lab-inspired creative editorial aesthetic */
.frontpage-hero {
    background: radial-gradient(circle at 85% 20%, rgba(109, 40, 217, 0.45), transparent 55%), #111111 !important;
}
.boost-navbar .nav-link.active {
    color: #c4b5fd !important;
}
.card {
    transition: border-color 0.2s ease, transform 0.2s ease;
}
.dashboard-card:hover {
    border-color: #6d28d9 !important;
    transform: translateY(-4px);
}
.breadcrumb {
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.72rem;
}`,
      }),
  },
  {
    id: 'teach-on-mars',
    name: 'Teach on Mars (LumApps)',
    description:
      'Energetic micro-learning & engagement feel: deep plum-indigo nav, Mars coral-red accents, circular icons, and rounded cards.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'plus-jakarta' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#d93829',
          secondary: '#e5e0f0',
          success: '#0d9488',
          info: '#4f46e5',
          warning: '#d97706',
          danger: '#be123c',
          bodyBg: '#f7f5fb',
          bodyColor: '#1f1b38',
          linkColor: '#c72c1e',
          navbarBg: '#1f1b38',
          navbarColor: '#ffffff',
          navbarShadow: true,
          drawerBg: '#ffffff',
          headerBannerBg: '#2b2450',
          loginBg: '#1f1b38',
          cardBg: '#ffffff',
          cardBorderColor: '#e9e4f5',
          inputBorderColor: '#d5cde8',
          tableStripedBg: '#faf8fd',
          tableHoverBg: '#fff1ef',
          tableBorderColor: '#e9e4f5',
          fontFamily: WEBFONT_CATALOG['plus-jakarta'].stack,
          headingsFont: 'plus-jakarta',
          headingsFontWeight: 700,
          borderRadius: '0.875rem',
          cardBorderRadius: '1.125rem',
          btnBorderRadius: '999px',
          inputBorderRadius: '0.75rem',
          btnFontWeight: 700,
          focusRingColor: '#d93829',
          courseIndexActiveBg: '#ffe8e5',
          enableShadows: true,
          courseContentMaxWidth: '900px',
          navbarHeight: '64px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#120f24',
          bodyColorDark: '#f5f3ff',
          navbarBgDark: '#191433',
          navbarColorDark: '#ffffff',
          drawerBgDark: '#17122e',
          cardBgDark: '#201a3d',
          cardBorderColorDark: '#362d61',
          linkColorDark: '#ff8a7a',
          loginBgDark: '#100d21',
        },
        layoutStyles: {
          loginStyle: 'glass',
          courseSectionStyle: 'cards',
          activityIconShape: 'circle',
          secondaryNavStyle: 'pills',
          footerStyle: 'columns',
          showBreadcrumbs: false,
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...TEACH_ON_MARS_TEMPLATES },
        postScss: `/* Teach on Mars / LumApps micro-learning style */
.frontpage-hero {
    background: linear-gradient(135deg, #1f1b38 0%, #3b1d5e 60%, #7c2243 100%) !important;
}
.boost-navbar .nav-link.active {
    color: #ff8a7a !important;
}
.progress-bar {
    background: linear-gradient(90deg, #d93829, #f97316);
}
.activity-item {
    border-radius: 1rem !important;
    transition: transform 0.15s ease, border-color 0.15s ease;
}
.activity-item:hover {
    transform: translateX(4px);
    border-color: #d93829 !important;
}`,
      }),
  },
  {
    id: 'softr',
    name: 'Softr.io Inspired',
    description:
      'Ultra-clean modern no-code SaaS: airy white canvas, crisp Bento cards, royal blue accents, frosted navbar, and soft shadows.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'inter' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#2563eb',
          secondary: '#e5e7eb',
          success: '#10b981',
          info: '#0ea5e9',
          warning: '#f59e0b',
          danger: '#ef4444',
          bodyBg: '#f9fafb',
          bodyColor: '#111827',
          linkColor: '#2563eb',
          navbarBg: '#ffffff',
          navbarColor: '#111827',
          navbarShadow: false,
          drawerBg: '#ffffff',
          headerBannerBg: '#ffffff',
          loginBg: '#f3f6ff',
          cardBg: '#ffffff',
          cardBorderColor: '#e5e7eb',
          inputBorderColor: '#d1d5db',
          tableStripedBg: '#f9fafb',
          tableHoverBg: '#eff6ff',
          tableBorderColor: '#e5e7eb',
          fontFamily: WEBFONT_CATALOG.inter.stack,
          headingsFont: 'inter',
          headingsFontWeight: 700,
          borderRadius: '0.625rem',
          cardBorderRadius: '0.875rem',
          btnBorderRadius: '0.5rem',
          inputBorderRadius: '0.5rem',
          btnFontWeight: 600,
          focusRingColor: '#2563eb',
          courseIndexActiveBg: '#eff6ff',
          enableShadows: true,
          spacer: '1.25rem',
          courseContentMaxWidth: '1020px',
          navbarHeight: '64px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0b0d12',
          bodyColorDark: '#f3f4f6',
          navbarBgDark: '#11141c',
          navbarColorDark: '#f9fafb',
          drawerBgDark: '#10131a',
          cardBgDark: '#151923',
          cardBorderColorDark: '#262c3a',
          linkColorDark: '#60a5fa',
          loginBgDark: '#090b10',
        },
        layoutStyles: {
          loginStyle: 'centered',
          courseSectionStyle: 'cards',
          activityIconShape: 'rounded',
          secondaryNavStyle: 'pills',
          footerStyle: 'minimal',
          showBreadcrumbs: true,
        },
        jsFeatures: {
          focusMode: false,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...SOFTR_TEMPLATES },
        postScss: `/* Softr.io-inspired crisp Bento SaaS aesthetic */
.boost-navbar {
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(15, 23, 42, 0.08) !important;
}
.frontpage-hero {
    background: linear-gradient(180deg, #eef4ff 0%, #f9fafb 100%) !important;
}
[data-bs-theme="dark"] .frontpage-hero {
    background: linear-gradient(180deg, #131c33 0%, #0b0d12 100%) !important;
}
.card {
    box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05), 0 6px 16px rgba(16, 24, 40, 0.04) !important;
    transition: transform 0.16s ease, box-shadow 0.16s ease;
}
.dashboard-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(37, 99, 235, 0.1) !important;
}`,
      }),
  },
  {
    id: 'learndash',
    name: 'LearnDash Inspired',
    description:
      'Course-creator Focus Mode aesthetic: crisp white canvas, trustworthy blue primary, emerald completion progress, and step circles.',
    build: (meta) =>
      mergeWithDefaults({
        meta,
        assets: { ...DEFAULT_CONFIG.assets, webfont: 'inter' },
        tokens: {
          ...DEFAULT_CONFIG.tokens,
          primary: '#0066cc',
          secondary: '#e2e8f0',
          success: '#008a5c',
          info: '#0284c7',
          warning: '#d97706',
          danger: '#dc2626',
          bodyBg: '#ffffff',
          bodyColor: '#1f2937',
          linkColor: '#0066cc',
          navbarBg: '#ffffff',
          navbarColor: '#1f2937',
          navbarShadow: true,
          drawerBg: '#f8fafc',
          headerBannerBg: '#f0f7ff',
          loginBg: '#f0f7ff',
          cardBg: '#ffffff',
          cardBorderColor: '#e2e8f0',
          inputBorderColor: '#cbd5e1',
          tableStripedBg: '#f8fafc',
          tableHoverBg: '#f0fdf4',
          tableBorderColor: '#e2e8f0',
          fontFamily: WEBFONT_CATALOG.inter.stack,
          headingsFont: 'inter',
          headingsFontWeight: 700,
          borderRadius: '0.5rem',
          cardBorderRadius: '0.75rem',
          btnBorderRadius: '999px',
          btnFontWeight: 600,
          focusRingColor: '#0066cc',
          courseIndexActiveBg: '#e6f2ff',
          enableShadows: false,
          courseContentMaxWidth: '880px',
          drawerLeftWidth: '300px',
        },
        darkTokens: {
          ...DEFAULT_CONFIG.darkTokens,
          bodyBgDark: '#0d1117',
          bodyColorDark: '#e6edf3',
          navbarBgDark: '#161b22',
          navbarColorDark: '#f0f6fc',
          drawerBgDark: '#12171e',
          cardBgDark: '#161b22',
          cardBorderColorDark: '#30363d',
          linkColorDark: '#58a6ff',
          loginBgDark: '#0d1117',
        },
        layoutStyles: {
          loginStyle: 'split',
          courseSectionStyle: 'accent-border',
          activityIconShape: 'circle',
          secondaryNavStyle: 'tabs',
          footerStyle: 'minimal',
          showBreadcrumbs: true,
        },
        jsFeatures: {
          focusMode: true,
          backToTop: true,
          stickyNavbarShadow: true,
          accessibilityBar: false,
        },
        templates: { ...DEFAULT_TEMPLATES, ...LEARNDASH_TEMPLATES },
        postScss: `/* LearnDash-inspired course progress & focus aesthetic */
.progress {
    height: 10px !important;
    border-radius: 999px;
    background-color: #e2e8f0;
}
.progress-bar {
    background-color: #008a5c !important;
    border-radius: 999px;
}
.course-content .activity-item {
    border-radius: 0.75rem !important;
    transition: background-color 0.15s ease, border-color 0.15s ease;
}
.course-content .activity-item:hover {
    background-color: #f0f9ff;
    border-color: #0066cc !important;
}
[data-bs-theme="dark"] .course-content .activity-item:hover {
    background-color: rgba(88, 166, 255, 0.1);
}`,
      }),
  },
];
