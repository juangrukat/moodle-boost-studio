# Moodle 5+ Boost Theme Studio

A local visual theme studio and plugin builder for **Moodle 5.0+ (Bootstrap 5)** Boost child themes—designed for developers and designers working alongside AI assistants.

![Mustache template editor and live Frontpage preview](docs/screenshots/studio-mustache-frontpage.png)

---

## What This Is For

Customizing Moodle's default **Boost** theme usually forces an uncomfortable choice:
- **Moodle's built-in Admin UI** only exposes a few surface settings (brand color, background image, raw SCSS text boxes) with no live preview and no Mustache/layout control.
- **Heavy commercial themes** look polished on day one, but override deep Moodle internals and lock you into proprietary shortcodes/page builders that make Moodle upgrades painful.

**Moodle 5+ Boost Theme Studio** gives you a third path: **visually design, inspect, and iterate on a clean, upgrade-safe Moodle 5+ Boost child theme locally**, then export a valid, ready-to-install `theme_<slug>.zip` plugin with zero vendor lock-in.

### What You Can Customize
- **Mustache Templates (Maximum Flexibility):** Live-edit 11 built-in Moodle 5+ templates (`theme_boost/navbar`, `footer`, `drawers`, `frontpage`, `core/full_header`, `loginform`, `modal`, `core_course/coursecard`, `coursecatalog`, `mod_quiz/attempt_summary`, `gradereport_user/user_report`) or add any custom `component/template` override. Only modified/new templates are exported so untouched core templates stay upgrade-safe.
- **Bootstrap 5 & Boost 5 Design Tokens:** Brand & semantic colors, **surface-aware nested contrast** (cards inside dark heroes automatically get readable text), 1-click **Auto-Harmonize from `$primary`**, dedicated **Dark Mode** (`[data-bs-theme="dark"]`) palette, cards, buttons, inputs, tables, modals/dropdowns/popovers/tooltips, typography (separate body, headings, and monospace fonts), spacing density (`$spacer`), focus rings, drawer/content widths, and Moodle 5+ activity icon purpose colors.
- **One-Click Layout & Style Variants:** Centered / Split-Screen / Frosted Glass login pages, Course section card/accent/compact styles, Activity icon shapes, Secondary nav tabs/pills, and breadcrumb toggles.
- **Production-Ready Plugin Packaging (Verified on Live Moodle 5.3+):** Automatically bundles binary images into `pix/` (logo, compact logo, favicon, login background, screenshot), auto-bundles every referenced `lucide/<name>` SVG into `pix_core/lucide/<name>.svg` with dark-surface contrast rules, injects Google Fonts via Moodle 5+'s native Hooks API (`db/hooks.php` + `classes/hook_callbacks.php` so `core_scss` never fails on external `@import url`), exports `config.php` flags & extra block regions, Moodle Privacy API `classes/privacy/provider.php` (`null_provider`), rich in-Moodle `settings.php` (with `pluginfile` handler), `core_renderer.php`, `icon_system_fontawesome.php`, zero-build executable `javascript/enhancements.js` (plus `amd/src/enhancements.js` source), TinyMCE `style/editor.css`, and Moodle App `style/mobile.css`.

---

## Screenshots

### Mimic the Look & Layout of Other LMS Platforms (One-Click Presets)
Because Boost child themes can override Moodle's Mustache layout templates (`drawers.mustache`, `navbar.mustache`, `frontpage.mustache`, `coursecard.mustache`), you aren't limited to recoloring vanilla Moodle—you can mimic the structural UI layout of popular LMS and SaaS platforms in one click and customize from there:

| TalentLMS Inspired | Canvas LMS Inspired |
| :---: | :---: |
| ![TalentLMS Inspired Course Layout](docs/screenshots/preset-talentlms.png) | ![Canvas LMS Inspired Course Layout](docs/screenshots/preset-canvas.png) |
| *Left corporate sidebar, 4-card KPI widget grid & Resume cards* | *72px left global icon rail, course nav & right To-Do stream* |

| The Learning Lab Inspired | Teach on Mars (LumApps) |
| :---: | :---: |
| ![The Learning Lab Inspired Course Layout](docs/screenshots/preset-learning-lab.png) | ![Teach on Mars Microlearning Course Layout](docs/screenshots/preset-teach-on-mars.png) |
| *Maison boutique header, Lora serif editorial lookbook feel* | *Gamified streak/XP bar, 3-min feed & bottom mobile nav bar* |

| Softr.io Inspired | LearnDash Inspired |
| :---: | :---: |
| ![Softr.io Inspired Course Layout](docs/screenshots/preset-softr.png) | ![LearnDash Inspired Focus Mode Course Layout](docs/screenshots/preset-learndash.png) |
| *Centered floating pill nav & full-width Bento workspace* | *Focus Mode top progress bar & Lesson/Topic/Quiz syllabus tree* |

### Visual Controls, Starter Presets, Dark Mode & Popups Preview
Preview real Bootstrap 5 contrast/tint math, live WCAG AA/AAA badges, Dark Mode surfaces, and Moodle modals/dropdowns/popovers/toasts before installing.

![Visual controls, Modern SaaS preset, Dark Mode, and Popups preview](docs/screenshots/studio-visual-dark-popups.png)

### Pre-Flight Validator, Visual Diff & One-Click Plugin Export
Catch invalid slugs, Mustache syntax errors, missing `settings.php` language strings, low contrast, or oversized `pix/` images before generating `theme_<slug>.zip`.

![Export tab with Pre-Flight Plugin Validator and generated Moodle 5+ plugin files](docs/screenshots/studio-export-preflight.png)

---

## Quickstart

```bash
cd studio
pnpm install
pnpm dev
```

Open **http://localhost:5173/**.

---

## How to Use It to Best Effect

### 1. Start From a Preset, Not a Blank Slate
Open the **Visual** tab and pick from **11 structural starter presets** — **Moodle 5 Boost Default**, **Clean University**, **Modern SaaS**, **Corporate Enterprise**, **High-Contrast Accessible (WCAG AAA)**, plus 6 LMS/app-inspired layouts (**TalentLMS**, **Canvas LMS**, **The Learning Lab**, **Teach on Mars / LumApps**, **Softr.io**, and **LearnDash**) — or pick a single `$primary` brand color and click **Auto-Harmonize from `$primary`** to generate a WCAG-verified Light + Dark palette automatically.

### 2. Use **Inspect** Mode to Find the Right Lever Fast
Click **Inspect** in the preview toolbar, then click any element in the live preview (navbar, footer, header, modal, card, button, activity badge, or table). The Studio jumps directly to the Mustache template or Visual controls responsible for it.

### 3. Check All 9 Views + Dark Mode + WCAG Contrast Before Exporting
Before exporting, sweep across:
- **Frontpage → Course → Activity → Catalog → Grades → Dashboard → Login → Popups → Kitchen Sink**
- Toggle **Light / Dark** and **Desktop / 768px / 390px** viewports.
- Confirm the **WCAG Contrast** pills in **Visual** and the **Pre-Flight Plugin Validator** in **Export** are green.

### 4. Co-Edit With an AI Assistant (Fastest Loop)
This studio is built to work hand-in-hand with AI coding tools:
1. Tweak colors, layout variants, and branding visually in the browser (changes auto-save to `localStorage`, with `⌘Z` / `⌘⇧Z` Undo/Redo).
2. In the **Export** tab, click **Save to Repo** — this writes `config/theme-config.json` and syncs your Mustache templates to `theme/templates/*.mustache`.
3. Click **Copy AI Handoff** and paste the summary into your AI assistant to request deeper Mustache markup, SCSS, or layout edits on disk.
4. Click **Reload from Repo** in the Studio to immediately preview the AI's disk edits live.
5. Run the headless CLI exporter anytime (or let your AI/CI run it):
   ```bash
   cd studio
   pnpm test
   pnpm export-plugin
   ```
   This validates `config/theme-config.json` and builds `dist/theme_<slug>.zip`.

---

## Repository Layout

- `studio/` — Vite + React + TypeScript + Bootstrap 5.3 visual studio, live Mustache preview engine, Pre-Flight validator, repo-sync API, and `.zip` packager.
- `theme/templates/` — Shared Moodle 5+ Mustache templates (`theme_boost/*`, `core/*`, `core_course/*`, `mod_quiz/*`, `gradereport_user/*`).
- `config/theme-config.json` — Version-controlled studio state (created when you click *Save to Repo*).
- `dist/` — Built Moodle plugin `.zip` artifacts (gitignored).
- `docs/screenshots/` — Studio screenshots used in this README.

---

## What Gets Exported in `theme_<slug>.zip`

```text
<slug>/
├── version.php                          # Moodle 5.0+ version, release & Boost dependency
├── config.php                           # Parents, layouts, block regions, flags, JS & SCSS hooks
├── lib.php                              # Pre/Post SCSS loaders + pluginfile handler
├── settings.php                         # Optional in-Moodle admin UI (brand color, logos, banner, footer, SCSS)
├── db/hooks.php                         # Moodle 5+ Hooks API registration for Google Fonts <link> injection
├── classes/
│   ├── hook_callbacks.php               # Theme-scoped <head> Google Fonts preconnect & stylesheet callback
│   ├── privacy/provider.php             # Moodle Privacy API null_provider
│   └── output/                          # Optional core_renderer.php & icon_system_fontawesome.php
├── javascript/enhancements.js           # Zero-build executable Focus Mode, Back-to-top, A11y JS
├── amd/src/enhancements.js              # Optional ES module source for Moodle Grunt workflows
├── lang/en/theme_<slug>.php             # Auto-matched language strings (zero [[missingstring]] errors)
├── scss/
│   ├── pre.scss                         # Bootstrap 5 + Moodle 5.3+ light, dark ($dark-surface-*) & login variables
│   └── post.scss                        # Surface-aware contrast (incl. dark login), --mds-* dark mode, static drawers, Lucide icons & custom rules
├── style/                               # Optional TinyMCE editor.css & Moodle App mobile.css
├── pix/                                 # Bundled binary logo, compactlogo, favicon, loginbg, screenshot
├── pix_core/lucide/*.svg                # Auto-bundled Lucide SVGs referenced by your Mustache templates
└── templates/<component>/*.mustache     # Only modified/added templates (untouched core stays upgrade-safe)
```

## Verified Compatibility (Moodle 5.3+ Live Suite)

All **11 starter presets** have been verified directly against a live **Moodle 5.3+ (PHP 8.4, PostgreSQL 17)** installation:
- **86/86 generated PHP files** pass `php -l` syntax checks.
- **11/11 presets** compile cleanly (~1.33 MB CSS each) through Moodle 5.3's real `core_scss` (`scssphp`) compiler with zero errors or Boost fallbacks, including `$dark-surface-*` and `--mds-*` Design System dark mode rules.
- **All Mustache overrides** (`theme_boost/drawers`, `navbar`, `footer`, `frontpage`, `core_course/coursecard`) parse and render against Moodle 5.3's real `theme_boost` context (`{{> theme_boost/head }}`, `{{{ output.main_content }}}`, `{{{ output.colour_mode_menu }}}`, `{{{ output.standard_end_of_body_html }}}`, and `{{#js}}` loader).
- **Bundled `pix_core/lucide/*.svg` icons** resolve through Moodle's `theme/image.php` (`image/svg+xml`) with automatic dark-surface inversion.
- **Google Fonts** load via Moodle 5+'s native `db/hooks.php` (`before_standard_head_html_generation`) without breaking `core_scss`.

You can also batch-export presets from the CLI:
```bash
cd studio
node scripts/export-preset.mjs --all        # exports all 11 presets to dist/
node scripts/export-preset.mjs canvas-lms my_canvas
```

## Installing & Smoke-Testing on a Live Moodle 5.0+ Site

1. Export `theme_<slug>.zip` (via **Download**, **Build to `dist/`**, or `pnpm export-plugin`).
2. In Moodle 5+, go to **Site administration → Plugins → Install plugins** and upload the `.zip`.
3. Complete the Moodle plugin upgrade step.
4. Switch to your theme under **Site administration → Appearance → Themes**.
5. Purge caches (**Site administration → Development → Purge caches**).
6. **Live smoke-test checklist:**
   - Check Login, Frontpage, Dashboard, Course page (both drawers), Quiz/Assignment (`incourse`), Gradebook table, and Activity Chooser modal.
   - Toggle Light / Dark mode (Moodle 5.3+ color modes) and test mobile width.
   - If `settings.php` was enabled, open **Appearance → Themes → `<Your Theme>`** and verify all controls render with no `[[missingstring]]` warnings.
