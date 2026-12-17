# Project Brief — Moodle 5+ Boost Theme Studio

## Outcome
A local visual tweaker and preview studio for **Moodle 5.0+ (Bootstrap 5)** Boost child themes. Users can visually customize Mustache templates, SCSS/CSS tokens, and Boost config flags, inspect every change before release, and export a ready-to-install Moodle 5+ child theme plugin (`.zip`).

## Decisions
- **Target Moodle version:** Moodle 5.0+ only (Bootstrap 5, `--bs-*` CSS custom properties, color modes).
- **Maximum flexibility first:** Start with **Mustache template** overrides as a first-class capability (shared single source of truth between the live browser preview and the exported Moodle plugin), alongside SCSS/CSS tokens and `config.php` flags.
- **Local-first runtime:** Built on Node/web tooling (`studio/`), with no Docker/PHP dependency required for visual tweaking.
- **Deployment boundary:** Prepare deployable `.zip` artifacts in `dist/`; never deploy automatically.
- **Plugin slug safety:** `theme/` holds the working child-theme source; the exporter packages it under `<slug>/` inside `dist/theme_<slug>.zip` and ensures `<slug>` matches across `version.php`, `config.php`, `lib.php`, and `lang/en/theme_<slug>.php`.

## Ideas (Out of Scope Until Chosen)
- Local Docker Moodle instance for 100% PHP/renderer live preview.
- Boost Union-style context "Flavours" (per-category/cohort branding).
- Programmatic scraper to sync all `!default` variables from a specific Moodle 5.x Git tag.

## Unknowns
- Final theme plugin slug and display name (can be configurable in the studio).
- Exact Moodle 5.x minor version on the target site (e.g., 5.0, 5.1, 5.2, 5.3) for `$plugin->requires`.

## Current Increment
1. **Folder structure & brief** (done).
2. **Studio v1 — Mustache + Bootstrap 5 live studio & Moodle 5+ `.zip` exporter** (done).
3. **Studio v2 — Full-site Boost 5+ builder** (implemented & verified):
   - Added 3 core Mustache templates (`theme_boost/frontpage`, `core/full_header`, `core_course/coursecard`) and live **Frontpage** preview.
   - Added fine-grained Bootstrap 5 component controls (cards, buttons, inputs, header banner, navbar shadow).
   - Added **extra block regions** (`above-content`, `below-content`, `footer-top`) with automatic `$THEME->layouts` + `lang` string generation.
   - Added **in-Moodle `settings.php`** generator (brand colour + Raw SCSS tabs) wired into `lib.php` and `lang/en/theme_<slug>.php`.

## Checks & Live Verification
- **Local Studio Checks:**
  - `pnpm test` (`studio/src/__tests__/studio.test.ts`): **16/16 passed** — validates slug/template checks, Moodle Mustache helpers, all 9 preview views, selective Mustache export, extra block region & `settings.php` language strings, `db/hooks.php` + `hook_callbacks.php` Google Fonts hook (no `@import url` in `post.scss`, no `empty($PAGE->theme)` magic-property bug), static drawer + Lucide icon rules, surface-aware contrast, and `.zip` binary packaging.
  - `pnpm build` (`tsc -b && vite build`): passed cleanly.
  - `pnpm export-plugin` & `node scripts/export-preset.mjs --all`: all 11 presets pass pre-flight validation and export cleanly to `dist/`.
- **Live Moodle 5.3+ Server Verification (PHP 8.4 / Postgres 17):**
  - **11/11 presets** passed PHP 8.4 lint (86/86 PHP files), real Moodle 5.3 `core_scss` compilation (~1.33 MB CSS each, zero errors/fallbacks), Mustache parsing, and Lucide SVG validation.
  - **4 flagship LMS themes** (`studio_canvas`, `studio_talent`, `studio_softr`, `studio_learndash`) installed via `admin/cli/upgrade.php`, passed `settings.php`, Privacy API `null_provider`, `pix_core/lucide/*.svg` URL & HTTP `image/svg+xml` delivery, live `theme_boost/drawers` + `core_course/coursecard` course rendering, live HTTP 200 checks, and Chromium visual inspection (0 console errors, 0 failed network requests, verified dark login panel contrast and `<head>` Google Fonts hook).

## Status
- **Implemented & Verified on Live Moodle 5.3+:** Complete Moodle 5+ Boost Theme Studio:
  - 11 live-editable Mustache templates aligned to Moodle 5.3's real core Mustache contract across 9 full-site preview views + custom `component/template` overrides
  - 11 structural starter presets (Boost Default, Clean University, Modern SaaS, Corporate Enterprise, High-Contrast AAA, TalentLMS, Canvas LMS, The Learning Lab, Teach on Mars / LumApps, Softr.io, LearnDash) + 33-icon Lucide SVG pack (auto-bundled into `pix_core/lucide/*.svg` with dark-surface icon auto-inversion)
  - Surface-aware nested contrast pairing (including dark login links, buttons, dropdowns & form inputs) + 1-click Auto-Harmonize from `$primary` + Light/Dark BS5.3 & Moodle 5.3 `--mds-*` tokens + live WCAG AA/AAA badges
  - Click-to-Inspect mode, `localStorage` auto-save, Undo/Redo, Vite dev Repo Sync API (`Save to Repo`, `Reload from Repo`, `Build to dist/`), `Copy AI Handoff`, headless CLI (`pnpm export-plugin` and `node scripts/export-preset.mjs`)
  - Production-grade Moodle 5+ ZIP exporter: `version.php` (with `$plugin->release`), `config.php` (with `BLOCK_ADDBLOCK_POSITION_FLATNAV` & `$THEME->javascripts_footer`), `lib.php`, `db/hooks.php` + `classes/hook_callbacks.php` (native Moodle 5+ Google Fonts `<head>` injection), `classes/privacy/provider.php`, rich `settings.php`, `core_renderer.php`, `icon_system_fontawesome.php`, zero-build `javascript/enhancements.js`, `style/editor.css`, `style/mobile.css`, binary `pix/` images, and Pre-Flight Validator (including `core_scss` `@import url` guard)
- **Published to GitHub:** https://github.com/juangrukat/moodle-boost-studio (`main`).
