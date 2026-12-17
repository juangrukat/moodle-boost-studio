# Moodle 5+ Boost Theme Studio

A local visual studio and plugin builder for **Moodle 5.0+ (Bootstrap 5)** Boost child themes—built for developers working alongside AI assistants.

## Quickstart

```bash
cd studio
pnpm install
pnpm dev
```

Open **http://localhost:5173/**.

## Developer + AI Workflow

1. **Tweak visually in the Studio** across 5 tabs (**Mustache**, **Visual**, **Assets**, **Config**, **Export**) and 9 live preview views (**Frontpage**, **Course**, **Activity**, **Catalog**, **Grades**, **Dashboard**, **Login**, **Popups**, **Kitchen Sink**).
   - Changes auto-save to `localStorage`; use **Undo / Redo** (`⌘Z` / `⌘⇧Z`) or **Reset** in the header.
   - Toggle **Inspect** in the preview toolbar and click any element to jump directly to its Mustache template or Visual controls.
2. **Sync with the repo for AI co-editing:**
   - Click **Save to Repo** (Export tab) to write `config/theme-config.json` and sync edited templates into `theme/templates/*.mustache`.
   - Click **Copy AI Handoff** to copy a compact summary of the active slug, templates, tokens, and any Pre-Flight warnings.
   - After an AI edits `config/theme-config.json` or `theme/templates/*.mustache`, click **Reload from Repo** in the Studio to see the changes live.
3. **Validate & export the Moodle 5+ child theme plugin:**
   - From the Studio: check the **Pre-Flight Plugin Validator**, then click **Download `theme_<slug>.zip`** or **Build to `dist/`**.
   - From the CLI (headless, great for AI/CI):
     ```bash
     cd studio
     pnpm test
     pnpm export-plugin
     ```
     This reads `config/theme-config.json`, runs all Pre-Flight checks, and writes `dist/theme_<slug>.zip`.

## Repository Layout

- `studio/` — Vite + React + TypeScript + Bootstrap 5.3 visual studio, live Mustache engine, Pre-Flight validator, and `.zip` packager.
- `theme/templates/` — Shared Moodle 5+ Mustache templates (`theme_boost/*`, `core/*`, `core_course/*`, `mod_quiz/*`, `gradereport_user/*`).
- `config/theme-config.json` — Version-controlled studio state (written by *Save to Repo*).
- `dist/` — Built Moodle plugin `.zip` artifacts (gitignored).

## Installing & Smoke-Testing on Live Moodle 5.0+

1. Upload `dist/theme_<slug>.zip` under **Site administration → Plugins → Install plugins**.
2. Complete the Moodle plugin upgrade screen.
3. Switch to your theme under **Site administration → Appearance → Themes**.
4. Purge caches (**Site administration → Development → Purge caches**).
5. **Smoke-test checklist:**
   - Login page, Frontpage, Dashboard, Course page (both drawers), Quiz/Assignment (`incourse`), Gradebook table, and Activity Chooser modal.
   - Toggle Light / Dark mode (Moodle 5.3+ color modes) and check mobile width.
   - If `settings.php` was generated, open **Appearance → Themes → `<Your Theme>`** and verify all labels/pickers render without `[[missingstring]]`.
