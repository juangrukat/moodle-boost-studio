import { describe, expect, it } from 'vitest';
import JSZip from 'jszip';
import {
  DEFAULT_CONFIG,
  mergeWithDefaults,
  ThemeConfig,
  validateSlug,
  validateTemplateKey,
} from '../schema/themeConfig';
import { STARTER_PRESETS } from '../schema/presets';
import { buildPreviewDocument, renderMoodleMustache } from '../preview/mustacheEngine';
import {
  bsColorContrast,
  generateHarmonizedPalette,
  getContrastRatio,
  getSurfaceColors,
  wcagGrade,
} from '../preview/colorMath';
import { buildPluginZip, generatePluginFiles } from '../exporter/pluginGenerator';
import { computeLineDiff } from '../exporter/diffUtil';
import { runPreflightChecks } from '../exporter/preflight';

describe('validateSlug', () => {
  it('accepts valid Moodle plugin slugs', () => {
    expect(validateSlug('myboost')).toBeNull();
    expect(validateSlug('acme_campus_5')).toBeNull();
  });

  it('rejects invalid or reserved slugs', () => {
    expect(validateSlug('My Boost!')).not.toBeNull();
    expect(validateSlug('5boost')).not.toBeNull();
    expect(validateSlug('boost')).not.toBeNull();
    expect(validateSlug('theme')).not.toBeNull();
  });
});

describe('validateTemplateKey', () => {
  it('accepts valid component/template paths', () => {
    expect(validateTemplateKey('core/full_header')).toBeNull();
    expect(validateTemplateKey('mod_quiz/attempt_summary')).toBeNull();
  });

  it('rejects malformed keys', () => {
    expect(validateTemplateKey('navbar')).not.toBeNull();
    expect(validateTemplateKey('Core/Navbar')).not.toBeNull();
  });
});

describe('renderMoodleMustache', () => {
  it('resolves Moodle {{#str}}, {{#pix}}, partials, and strips {{#js}}', () => {
    const templates = {
      'theme_boost/test':
        '<header>{{#str}} editmode, core {{/str}} {{#pix}} i/notifications, core, Alerts {{/pix}}{{> theme_boost/part}}{{#js}}require(["core/log"], fn);{{/js}}</header>',
      'theme_boost/part': '<span>PARTIAL_OK</span>',
    };
    const result = renderMoodleMustache('theme_boost/test', templates, {});
    expect(result.error).toBeNull();
    expect(result.html).toContain('Edit mode');
    expect(result.html).toContain('<svg');
    expect(result.html).toContain('PARTIAL_OK');
    expect(result.html).not.toContain('require([');
  });
});

describe('Moodle 5+ plugin generator & zip packager', () => {
  it('generates required Moodle 5+ files and only overridden Mustache templates', async () => {
    const config: ThemeConfig = {
      ...DEFAULT_CONFIG,
      meta: {
        ...DEFAULT_CONFIG.meta,
        slug: 'campus_five',
        displayName: 'Campus Five',
      },
      tokens: {
        ...DEFAULT_CONFIG.tokens,
        primary: '#7c3aed',
      },
      boostConfig: {
        ...DEFAULT_CONFIG.boostConfig,
        removedPrimaryNavItems: ['home'],
      },
      templates: {
        ...DEFAULT_CONFIG.templates,
        'theme_boost/footer': '<footer>Custom Campus Five Footer</footer>',
      },
    };

    const files = generatePluginFiles(config);
    const paths = files.map((f) => f.path);

    expect(paths).toContain('campus_five/version.php');
    expect(paths).toContain('campus_five/config.php');
    expect(paths).toContain('campus_five/lib.php');
    expect(paths).toContain('campus_five/lang/en/theme_campus_five.php');
    expect(paths).toContain('campus_five/scss/pre.scss');
    expect(paths).toContain('campus_five/scss/post.scss');
    expect(paths).toContain('campus_five/templates/theme_boost/footer.mustache');
    // Unmodified templates should NOT be exported
    expect(paths).not.toContain('campus_five/templates/theme_boost/navbar.mustache');

    const configPhp = files.find((f) => f.path === 'campus_five/config.php')!.content;
    expect(configPhp).toContain("defined('MOODLE_INTERNAL') || die();");
    expect(configPhp).toContain("$THEME->name = 'campus_five';");
    expect(configPhp).toContain("$THEME->removedprimarynavitems = ['home'];");

    const preScss = files.find((f) => f.path === 'campus_five/scss/pre.scss')!.content;
    expect(preScss).toContain('$primary: #7c3aed;');

    // Verify ZIP archive unpacks cleanly
    const blob = await buildPluginZip(config);
    const loaded = await JSZip.loadAsync(await blob.arrayBuffer());
    expect(Object.keys(loaded.files)).toContain('campus_five/version.php');
    expect(Object.keys(loaded.files)).toContain('campus_five/templates/theme_boost/footer.mustache');
  });

  it('refuses to generate a plugin when slug is invalid', () => {
    const badConfig: ThemeConfig = {
      ...DEFAULT_CONFIG,
      meta: { ...DEFAULT_CONFIG.meta, slug: 'Invalid Slug!' },
    };
    expect(() => generatePluginFiles(badConfig)).toThrow(/Invalid theme slug/);
  });

  it('emits matching lang strings for extra block regions and settings.php', () => {
    const config: ThemeConfig = {
      ...DEFAULT_CONFIG,
      meta: { ...DEFAULT_CONFIG.meta, slug: 'fineboost', displayName: 'Fine Boost' },
      boostConfig: {
        ...DEFAULT_CONFIG.boostConfig,
        extraBlockRegions: ['above-content', 'footer-top'],
        generateAdminSettings: true,
      },
    };

    const files = generatePluginFiles(config);
    const configPhp = files.find((f) => f.path === 'fineboost/config.php')!.content;
    const settingsPhp = files.find((f) => f.path === 'fineboost/settings.php')!.content;
    const langPhp = files.find((f) => f.path === 'fineboost/lang/en/theme_fineboost.php')!.content;

    expect(configPhp).toContain("'above-content'");
    expect(configPhp).toContain("'footer-top'");
    expect(langPhp).toContain("$string['region-above-content']");
    expect(langPhp).toContain("$string['region-footer-top']");

    // Verify every get_string('key', 'theme_fineboost') in settings.php exists in lang file
    const matches = [...settingsPhp.matchAll(/get_string\('([^']+)',\s*'theme_fineboost'\)/g)];
    expect(matches.length).toBeGreaterThan(0);
    for (const [, key] of matches) {
      expect(langPhp).toContain(`$string['${key}']`);
    }
  });

  it('renders all 7 full-site preview views with zero Mustache errors', () => {
    const cases: Array<[Parameters<typeof buildPreviewDocument>[0], string]> = [
      ['frontpage', 'Featured Courses'],
      ['course', 'Week 1 — Foundations'],
      ['activity', 'Question 2 — Bootstrap 5'],
      ['catalog', 'All categories (24)'],
      ['gradebook', 'User Grade Report — CS101'],
      ['dashboard', 'Upcoming deadline'],
      ['login', 'Sign in to your learning portal'],
      ['overlays', 'Add an activity or resource'],
      ['kitchensink', 'Buttons &amp; Auto-Contrast States'],
    ];

    for (const [page, expectedText] of cases) {
      const preview = buildPreviewDocument(page, DEFAULT_CONFIG, 'light');
      expect(preview.error, `Failed on ${page}`).toBeNull();
      expect(preview.htmlDoc).toContain(expectedText);
    }
  });

  it('falls back to built-in templates when config.templates is stale or partial', () => {
    const staleConfig: ThemeConfig = {
      ...DEFAULT_CONFIG,
      templates: { 'theme_boost/navbar': DEFAULT_CONFIG.templates['theme_boost/navbar'] },
    };
    const activity = buildPreviewDocument('activity', staleConfig, 'light');
    const catalog = buildPreviewDocument('catalog', staleConfig, 'light');
    const gradebook = buildPreviewDocument('gradebook', staleConfig, 'light');

    expect(activity.error).toBeNull();
    expect(catalog.error).toBeNull();
    expect(gradebook.error).toBeNull();
  });

  it('exports full-featured plugin: pix binary PNG, dark tokens, rich settings, renderers, JS, editor & mobile CSS', async () => {
    // 1x1 transparent PNG
    const tinyPngDataUrl =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

    const config = mergeWithDefaults({
      meta: { ...DEFAULT_CONFIG.meta, slug: 'fullboost', displayName: 'Full Boost' },
      assets: {
        ...DEFAULT_CONFIG.assets,
        webfont: 'inter',
        logoDataUrl: tinyPngDataUrl,
        screenshotDataUrl: tinyPngDataUrl,
      },
      darkTokens: {
        ...DEFAULT_CONFIG.darkTokens,
        bodyBgDark: '#0a0d12',
      },
      boostConfig: {
        ...DEFAULT_CONFIG.boostConfig,
        unaddableBlocks: ['navigation', 'settings'],
        requiredBlocks: ['navigation'],
        includeEditorSheet: true,
        activityHeaderHideDescription: true,
        generateMobileCss: true,
      },
      adminSettings: {
        ...DEFAULT_CONFIG.adminSettings,
        enabled: true,
        includeLogoUpload: true,
        includeLoginBgUpload: true,
        includeAnnouncementBanner: true,
        defaultBannerText: 'Welcome to Moodle 5!',
        includeFooterSettings: true,
      },
      phpExtensions: {
        generateCoreRenderer: true,
        addRoleBodyClasses: true,
        generateIconSystem: true,
        iconOverrides: [{ moodleKey: 'core:i/settings', faClass: 'fa-sliders' }],
      },
      jsFeatures: {
        focusMode: true,
        backToTop: true,
        stickyNavbarShadow: true,
        accessibilityBar: true,
      },
    });

    const files = generatePluginFiles(config);
    const byPath = new Map(files.map((f) => [f.path, f]));

    expect(byPath.has('fullboost/pix/logo.png')).toBe(true);
    expect(byPath.has('fullboost/pix/screenshot.png')).toBe(true);
    expect(byPath.has('fullboost/style/editor.css')).toBe(true);
    expect(byPath.has('fullboost/style/mobile.css')).toBe(true);
    expect(byPath.has('fullboost/classes/output/core_renderer.php')).toBe(true);
    expect(byPath.has('fullboost/classes/output/icon_system_fontawesome.php')).toBe(true);
    expect(byPath.has('fullboost/classes/privacy/provider.php')).toBe(true);
    expect(byPath.has('fullboost/db/hooks.php')).toBe(true);
    expect(byPath.has('fullboost/classes/hook_callbacks.php')).toBe(true);
    expect(byPath.has('fullboost/javascript/enhancements.js')).toBe(true);
    expect(byPath.has('fullboost/amd/src/enhancements.js')).toBe(true);

    // Check dark tokens, webfont Moodle 5+ hook injection (no @import url in post.scss), pluginfile handler
    expect(byPath.get('fullboost/scss/pre.scss')!.content).toContain('$body-bg-dark: #0a0d12;');
    expect(byPath.get('fullboost/scss/post.scss')!.content).not.toContain('@import url(');
    expect(byPath.get('fullboost/classes/hook_callbacks.php')!.content).toContain('fonts.googleapis.com');
    expect(byPath.get('fullboost/classes/hook_callbacks.php')!.content).toContain('$PAGE instanceof \\moodle_page');
    expect(byPath.get('fullboost/classes/hook_callbacks.php')!.content).not.toContain('empty($PAGE->theme)');
    expect(byPath.get('fullboost/db/hooks.php')!.content).toContain('before_standard_head_html_generation');
    expect(byPath.get('fullboost/lib.php')!.content).toContain('function theme_fullboost_pluginfile');
    expect(byPath.get('fullboost/config.php')!.content).toContain("unaddableblocks = 'navigation,settings'");
    expect(byPath.get('fullboost/config.php')!.content).toContain("editor_sheets = ['editor']");
    expect(byPath.get('fullboost/config.php')!.content).toContain("javascripts_footer = ['enhancements']");
    expect(byPath.get('fullboost/config.php')!.content).toContain('BLOCK_ADDBLOCK_POSITION_FLATNAV');
    expect(byPath.get('fullboost/version.php')!.content).toContain("$plugin->release   = '1.0.0';");
    expect(byPath.get('fullboost/lang/en/theme_fullboost.php')!.content).toContain("$string['privacy:metadata']");

    const settingsPhp = byPath.get('fullboost/settings.php')!.content;
    const langPhp = byPath.get('fullboost/lang/en/theme_fullboost.php')!.content;
    const matches = [...settingsPhp.matchAll(/get_string\('([^']+)',\s*'theme_fullboost'\)/g)];
    expect(matches.length).toBeGreaterThan(10);
    for (const [, key] of matches) {
      expect(langPhp, `Missing lang string "${key}"`).toContain(`$string['${key}']`);
    }

    // Verify binary PNG in ZIP starts with PNG magic bytes (89 50 4E 47)
    const blob = await buildPluginZip(config);
    const loaded = await JSZip.loadAsync(await blob.arrayBuffer());
    const pngBytes = await loaded.files['fullboost/pix/logo.png'].async('uint8array');
    expect(Array.from(pngBytes.slice(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });

  it('builds all starter presets cleanly, passes pre-flight checks, and computes line diffs', () => {
    expect(STARTER_PRESETS.length).toBeGreaterThanOrEqual(11);
    for (const preset of STARTER_PRESETS) {
      const built = preset.build(DEFAULT_CONFIG.meta);
      const checks = runPreflightChecks(built);
      const failures = checks.filter((c) => c.status === 'fail');
      expect(failures, `Preset "${preset.id}" failed pre-flight`).toEqual([]);
      const previewLight = buildPreviewDocument('frontpage', built, 'light');
      const previewCourse = buildPreviewDocument('course', built, 'light');
      const previewDash = buildPreviewDocument('dashboard', built, 'dark');
      expect(previewLight.error).toBeNull();
      expect(previewCourse.error).toBeNull();
      expect(previewDash.error).toBeNull();
    }

    // Verify structural Mustache template overrides & referenced Lucide SVGs export into plugin ZIP
    const canvas = STARTER_PRESETS.find((p) => p.id === 'canvas-lms')!.build(DEFAULT_CONFIG.meta);
    const canvasFiles = generatePluginFiles(canvas).map((f) => f.path);
    expect(canvasFiles).toContain('myboost/templates/theme_boost/drawers.mustache');
    expect(canvasFiles).toContain('myboost/pix_core/lucide/calendar.svg');
    expect(canvasFiles).toContain('myboost/pix_core/lucide/inbox.svg');

    const softr = STARTER_PRESETS.find((p) => p.id === 'softr')!.build(DEFAULT_CONFIG.meta);
    const softrFiles = generatePluginFiles(softr).map((f) => f.path);
    expect(softrFiles).toContain('myboost/templates/theme_boost/navbar.mustache');
    expect(softrFiles).toContain('myboost/templates/theme_boost/frontpage.mustache');

    const diff = computeLineDiff('a\nb\nc', 'a\nx\nc');
    expect(diff).toEqual([
      { type: 'same', text: 'a' },
      { type: 'remove', text: 'b' },
      { type: 'add', text: 'x' },
      { type: 'same', text: 'c' },
    ]);
  });

  it('computes BS5 auto-contrast and catches low-contrast themes in pre-flight checks', () => {
    expect(bsColorContrast('#ffea00')).toBe('#000000');
    expect(bsColorContrast('#1b365d')).toBe('#ffffff');
    expect(wcagGrade(getContrastRatio('#000000', '#ffffff'))).toBe('AAA');

    const defaultChecks = runPreflightChecks(DEFAULT_CONFIG);
    expect(defaultChecks.some((c) => c.status === 'fail')).toBe(false);

    const lowContrastConfig = mergeWithDefaults({
      tokens: { ...DEFAULT_CONFIG.tokens, bodyColor: '#cccccc', bodyBg: '#ffffff' },
    });
    const failedChecks = runPreflightChecks(lowContrastConfig);
    const bodyCheck = failedChecks.find((c) => c.id === 'contrast-body');
    expect(bodyCheck?.status).toBe('fail');
  });

  it('renders Kitchen Sink view and exports layout style variants', () => {
    const styled = mergeWithDefaults({
      layoutStyles: {
        loginStyle: 'glass',
        courseSectionStyle: 'accent-border',
        activityIconShape: 'circle',
        secondaryNavStyle: 'pills',
        footerStyle: 'columns',
        showBreadcrumbs: false,
      },
    });
    const preview = buildPreviewDocument('kitchensink', styled, 'light', true);
    expect(preview.error).toBeNull();
    expect(preview.htmlDoc).toContain('Buttons &amp; Auto-Contrast States');
    expect(preview.htmlDoc).toContain('boost-inspect');

    const files = generatePluginFiles(styled);
    const preScss = files.find((f) => f.path.endsWith('/scss/pre.scss'))!.content;
    const postScss = files.find((f) => f.path.endsWith('/scss/post.scss'))!.content;
    expect(preScss).toContain('$modal-content-bg:');
    expect(preScss).toContain('$dropdown-bg:');
    expect(preScss).toContain('$popover-bg:');
    expect(preScss).toContain('$tooltip-bg:');
    expect(postScss).toContain('backdrop-filter: blur(14px)');
    expect(postScss).toContain('border-radius: 999px !important');
    expect(postScss).toContain('.breadcrumb { display: none !important; }');
  });

  it('computes readable surface-aware colors for nested containers and harmonizes tricky brand colors', () => {
    // Corporate Enterprise dark hero (#0f172a) gets light text & readable muted text; nested white card gets dark text
    const darkHero = getSurfaceColors('#0f172a');
    expect(getContrastRatio(darkHero.text, '#0f172a')).toBeGreaterThanOrEqual(7);
    expect(getContrastRatio(darkHero.muted, '#0f172a')).toBeGreaterThanOrEqual(4.5);

    const lightCard = getSurfaceColors('#ffffff');
    expect(getContrastRatio(lightCard.text, '#ffffff')).toBeGreaterThanOrEqual(7);
    expect(getContrastRatio(lightCard.muted, '#ffffff')).toBeGreaterThanOrEqual(4.5);

    // Harmonizing even a bright yellow brand color guarantees >= 4.5:1 links in both Light and Dark mode
    const pal = generateHarmonizedPalette('#eab308');
    expect(getContrastRatio(pal.light.linkColor, pal.light.cardBg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(pal.dark.linkColorDark, pal.dark.cardBgDark)).toBeGreaterThanOrEqual(4.5);

    // Corporate Enterprise preset passes all pre-flight checks and emits light text for dark hero
    const corp = STARTER_PRESETS.find((p) => p.id === 'corporate')!.build(DEFAULT_CONFIG.meta);
    const checks = runPreflightChecks(corp);
    expect(checks.some((c) => c.status === 'fail')).toBe(false);
    const preview = buildPreviewDocument('frontpage', corp, 'light');
    expect(preview.htmlDoc).toContain('--bs-secondary-color: ' + darkHero.muted);
  });

  it('guards against @import url(...) in raw postScss and emits Moodle 5.3 static drawer & Lucide icon rules', () => {
    const badImport = mergeWithDefaults({
      postScss: '@import url("https://fonts.googleapis.com/css2?family=Inter");',
    });
    const failed = runPreflightChecks(badImport).find((c) => c.id === 'scss-import-guard');
    expect(failed?.status).toBe('fail');

    for (const preset of STARTER_PRESETS) {
      const cfg = preset.build(DEFAULT_CONFIG.meta);
      const files = generatePluginFiles(cfg);
      const postScss = files.find((f) => f.path.endsWith('/scss/post.scss'))!.content;
      expect(postScss, `Preset ${preset.id} leaked @import url`).not.toMatch(/@import\s+url\s*\(/i);
      expect(postScss).toContain('.drawer.studio-drawer-static');
      expect(postScss).toContain('img.icon[src*="lucide/"]');
    }
  });
});
