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

## Checks
- `pnpm test` (`studio/src/__tests__/studio.test.ts`): **9/9 passed** — verifies slug/template validation, Moodle Mustache helpers, Frontpage partial rendering, selective Mustache export, extra block region lang strings, `settings.php` string completeness, and `.zip` unpacking.
- `pnpm build` (`tsc -b && vite build`): passed cleanly.
- Remaining unverified: live upload & activation of an exported `theme_<slug>.zip` on a real Moodle 5.0+ instance.

## Status
- **Implemented & Verified:** Complete Moodle 5+ Boost Theme Studio (ready for live Moodle 5.0+ smoke test):
  - 11 live-editable Mustache templates across 9 full-site preview views + custom `component/template` overrides
  - 11 structural starter presets (Boost Default, Clean University, Modern SaaS, Corporate Enterprise, High-Contrast AAA, TalentLMS, Canvas LMS, The Learning Lab, Teach on Mars / LumApps, Softr.io, LearnDash) + 33-icon Lucide SVG pack (auto-bundled into `pix_core/lucide/*.svg` on export)
  - Surface-aware nested contrast pairing + 1-click Auto-Harmonize from `$primary` + Light/Dark BS5.3 tokens + live WCAG AA/AAA badges
  - Click-to-Inspect mode, `localStorage` auto-save, Undo/Redo, Vite dev Repo Sync API (`Save to Repo`, `Reload from Repo`, `Build to dist/`), `Copy AI Handoff`, headless CLI (`pnpm export-plugin`)
  - Production-grade Moodle 5+ ZIP exporter: `version.php` (with `$plugin->release`), `config.php` (with `BLOCK_ADDBLOCK_POSITION_FLATNAV` & `$THEME->javascripts_footer`), `lib.php`, `classes/privacy/provider.php`, rich `settings.php`, `core_renderer.php`, `icon_system_fontawesome.php`, zero-build `javascript/enhancements.js`, `style/editor.css`, `style/mobile.css`, binary `pix/` images, and Pre-Flight Validator
- **Checks:** `pnpm test` (**15/15 passed**), `pnpm build` (`tsc -b && vite build` passed), `pnpm export-plugin` (all 10 pre-flight checks passed, exported `dist/theme_myboost.zip`).
- **Unverified:** Live upload & activation of an exported `theme_<slug>.zip` on a real Moodle 5.0+ server (expected to be smoke-tested by developers on their Moodle 5+ instance).
- **Published to GitHub:** https://github.com/juangrukat/moodle-boost-studio (`main`).
