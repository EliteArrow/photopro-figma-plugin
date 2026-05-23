# Contributing to PhotoPro

Thanks for your interest! PhotoPro is a small, hackable Figma plugin with no build step — so it's an easy codebase to dive into.

## How to help

- **🐛 Report bugs** — [open an issue](../../issues/new?template=bug_report.md) with steps to reproduce.
- **✨ Suggest features** — [open an issue](../../issues/new?template=feature_request.md). Photo-editing ideas, UX tweaks, performance work all welcome.
- **🛠 Submit a PR** — fork → branch → pull request. See below.

## Development setup

There is **no build step**. The plugin is plain HTML/CSS/JS.

1. Clone your fork:
   ```bash
   git clone https://github.com/EliteArrow/photopro-figma-plugin.git
   cd photopro-figma-plugin
   ```
2. Open **Figma Desktop** → **Plugins → Development → Import plugin from manifest…** → pick `manifest.json`.
3. Edit `ui.html` or `code.js` in your editor of choice.
4. In Figma, run the plugin from **Plugins → Development → PhotoPro**. After each edit, run the plugin again (or use Figma's **Run last plugin** shortcut: `Cmd/Ctrl+Option+P`).

### Where to look in the code

- `code.js` — Main thread. Reads/writes image fills via the Figma API. Stays small.
- `ui.html` — Everything else, in three sections:
  - **CSS** — design tokens at the top (`:root` + brand-overrides block at the bottom of `<style>`).
  - **Adjustment engine** — pure functions like `applyVibrance(data, w, h, params)` that mutate a `Uint8ClampedArray` in place. Add a new adjustment by writing one of these.
  - **UI builders** — `buildSlider`, `buildSelect`, `buildCard`, etc., driven by the declarative `ADJUSTMENTS` array.

### Adding a new adjustment

1. Write `applyMyEffect(data, w, h, p)` in the adjustment engine section.
2. Add an entry to the `ADJUSTMENTS` array:
   ```js
   {
     id: 'myEffect',
     name: 'My Effect',
     category: 'effects',         // basic | tone | color | effects
     desc: 'One-line friendly description shown to users.',
     params: [ SLIDER('strength', 'Strength', 0, 100, 0) ],
     apply: applyMyEffect,
   }
   ```
3. Run the plugin again — your new card appears in the chosen tab. That's it.

## Coding style

- Plain ES2017 JS, no transpilation.
- Tabs are **2 spaces**. Single quotes for JS strings.
- No external runtime dependencies. The plugin is intentionally dependency-free so it stays small and trustworthy.
- Comments welcome where logic isn't obvious (especially in the math-heavy adjustment functions).

## Pull request checklist

- [ ] Plugin still loads and runs cleanly in Figma Desktop
- [ ] No new external network access (`manifest.json` networkAccess stays `none`)
- [ ] If you added or changed an adjustment, you tested it on at least one real image
- [ ] You updated `CHANGELOG.md` under the **Unreleased** section
- [ ] You ran a quick syntax check:
  ```bash
  node --check code.js
  awk '/^<script>$/{f=1;next}/^<\/script>$/{f=0}f' ui.html | node --check /dev/stdin
  ```

## Code of conduct

Be kind. Assume good intent. Critique code, not people.
