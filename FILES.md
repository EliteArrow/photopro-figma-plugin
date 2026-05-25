# PhotoPro — file map

What every file in this folder is for. **You only need to edit `code.js` and `ui.html`** to change how the plugin behaves; everything else is config, docs, or assets.

## 🎯 The plugin itself (required to run in Figma)

| File | Purpose |
|------|---------|
| **`manifest.json`** | The plugin manifest. Tells Figma the plugin's name, entry points, and that it makes no network requests. **This is the file you point Figma at** when you "Import plugin from manifest". |
| **`code.js`** | Main thread (Figma sandbox). Talks to the Figma API — reads the image bytes from the selected layer, writes them back after Apply. ~150 lines. |
| **`ui.html`** | Everything the user sees + all the pixel-processing math. CSS at the top, the adjustment engine in the middle, the UI builders at the bottom. The `GITHUB_URL` constant near the top of the script controls where the GitHub button opens. |

## 🖼 Brand assets

| File | Purpose |
|------|---------|
| **`icon.png`** | 128×128 plugin icon. Required by Figma Community for the listing. |
| **`icon-512.png`** | 512×512 high-res copy. Used by the README banner. |
| **`cover.png`** | 1920×960 Figma Community cover image. Upload this in the submission form's "Cover art" field. |
| **`cover-2.png`** | Alternate cover / showcase image displayed in the GitHub README. |

## 📖 Repo documentation

| File | Purpose |
|------|---------|
| **`README.md`** | The repo landing page. Auto-rendered by GitHub. Contains install steps, usage, the full adjustment list, and contribution links. |
| **`LICENSE`** | MIT license. |
| **`CONTRIBUTING.md`** | Guide for people who want to contribute code. Linked from the README. |
| **`CHANGELOG.md`** | Version history. Update this when you cut a new release. |
| **`PUBLISHING.md`** | Step-by-step for publishing on the Figma Community, with paste-ready text for every submission field. Use this once, then ignore. |
| **`FILES.md`** | This file. |

## ⚙️ Git / GitHub plumbing

| File | Purpose |
|------|---------|
| **`.gitignore`** | Tells git to ignore OS junk (`.DS_Store`), editor files (`.vscode/`), and `node_modules/`. |
| **`.github/PULL_REQUEST_TEMPLATE.md`** | Auto-filled when someone opens a PR. |
| **`.github/ISSUE_TEMPLATE/bug_report.md`** | Auto-filled when someone reports a bug. |
| **`.github/ISSUE_TEMPLATE/feature_request.md`** | Auto-filled when someone requests a feature. |
| **`setup-repo.sh`** | One-time helper for forks. Swaps the `YOUR_USERNAME` placeholder for their GitHub handle and runs `git init`. You already ran this — keep it for anyone who forks the repo. |

---

## 🚀 Workflows

### To test the plugin in Figma
1. Open Figma Desktop.
2. Plugins → Development → **Import plugin from manifest…**
3. Pick `manifest.json` from this folder.
4. Plugins → Development → **PhotoPro** to run.
5. After editing `ui.html` or `code.js`, just run the plugin again (no rebuild — it's plain HTML/JS).

### To publish to the Figma Community
Follow `PUBLISHING.md` step-by-step. Everything you need to paste is there.

### To push updates to GitHub
```bash
git add .
git commit -m "Your change description"
git push
```

### When the Figma Community listing is approved
Update the "Coming soon" line in `README.md` — exact snippet is in `PUBLISHING.md` under "After your plugin is approved".
