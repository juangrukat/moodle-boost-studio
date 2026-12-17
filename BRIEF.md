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
- **Implemented & Verified:** Full Studio v4.1 (complete Moodle 5+ Boost child theme builder):
  - 11 live-editable Mustache templates across 9 full-site preview views (Frontpage, Course, Activity, Catalog, Grades/Forms, Dashboard, Login, Popups/Overlays, Kitchen Sink) + custom template overrides
  - Layout & style variants (Login: Centered/Split/Glass; Course sections: Default/Cards/Accent-border/Compact; Activity icon shapes; Secondary nav tabs/pills; Footer styles; Breadcrumbs toggle)
  - Light & Dark BS5.3 tokens (including modals, dropdowns, popovers, tooltips) + 4 starter presets + real BS5 auto-contrast/hover/subtle-tint math + live WCAG AA/AAA contrast badges
  - Finer typography & spacing (separate Headings font, Monospace font, line-height, spacing density `$spacer`, focus ring, course index active bg)
  - Click-to-Inspect mode + `localStorage` auto-save (with Reset button)
  - Webfont picker + binary `pix/` image bundling + Interactive JS (`amd/src/enhancements.js`) + PHP `core_renderer.php` & `icon_system_fontawesome.php` + rich `settings.php` + `style/editor.css` + `style/mobile.css`
  - Pre-Flight Plugin Validator + Export visual diff viewer (`Code` / `Diff`) + `.zip` & JSON export
  - Developer + AI Workflow Pack: Vite dev repo-sync API (`Save to Repo`, `Reload from Repo`, `Build to dist/`), headless CLI (`pnpm export-plugin`), Undo/Redo (`⌘Z`/`⌘⇧Z`), `Copy AI Handoff`, and root `README.md`
- **Checks:** `pnpm test` (**14/14 passed**), `pnpm build` (`tsc -b && vite build` passed), `pnpm export-plugin` (all 9 pre-flight checks passed, exported `dist/theme_myboost.zip`).
- **Unverified:** Live upload & activation of an exported `theme_<slug>.zip` on a real Moodle 5.0+ server.
- **Deployed:** None (not yet pushed to GitHub).
