# Publishing PhotoPro to the Figma Community

> ### 🔄 Republishing from a new account
>
> If you previously published from a different account (e.g. switched from company → personal), a few things to know:
>
> 1. **Your old plugin ID is gone for you.** The previous ID (`1640065721653983859` in the company account) can't be transferred between accounts. Publishing from the new account assigns a **fresh** plugin ID.
> 2. **`manifest.json` should NOT contain the old ID.** It's already reset to `"id": "photopro"` (the dev placeholder). Figma will overwrite this with the new ID automatically when you publish from the new account.
> 3. **The old listing may still exist on the company account.** Options:
>    - **Leave it.** Harmless but creates two listings with the same name. Users may install the stale one.
>    - **Unpublish it.** If you still have access to the company account, sign in there, go to your published plugins in your profile, and unpublish "PhotoPro". This is the cleanest path.
>    - **No access.** If you've lost access to the company account entirely, ask Figma support (`support@figma.com`) to unpublish it on your behalf — they can do this if you can prove the work is yours (link to your GitHub repo, commit history, etc.).
> 4. **Be ready for the name check.** If the company listing is still live, Figma may flag the new submission as duplicate. Mention the situation in the support contact field on the submission form to head this off.

---

This is the step-by-step for getting PhotoPro listed on the Figma Community. Everything you need to paste into the submission form is below.

## Pre-publish checklist

- [x] `manifest.json` has `name: "PhotoPro"` and `networkAccess: { allowedDomains: ["none"] }` with a `reasoning` field
- [x] `icon.png` exists at 128×128
- [x] `cover.png` exists at 1920×960
- [x] Tested the plugin on at least 3 different images (PNG and JPG, large and small)
- [x] Tested all 8 quick-look presets
- [x] `Apply` and `Apply as new` both work
- [x] Compare button + Space bar both flash the original
- [x] No console errors when running the plugin
- [ ] (Optional) recorded a short 10–15s demo video of the plugin in action — Figma lets you attach one to the listing

## Submission flow

1. Open **Figma Desktop**.
2. Make sure your latest code is loaded as a development plugin: **Plugins → Development → Import plugin from manifest…** → pick `manifest.json`.
3. **Plugins → Development → Manage plugins in development** → click **PhotoPro** → **Publish new release**.
4. Fill in the fields using the paste-ready text below.
5. Submit. Review usually takes a few business days.

> **Note:** the first time you publish, Figma assigns your plugin a real `id` and overwrites the `"id": "photopro"` in your `manifest.json`. Don't worry — you don't need to keep the dev ID around.

## Paste-ready submission text

### Name
```
PhotoPro
```

### Tagline (≤50 chars)
```
Photoshop-style image adjustments in Figma
```
*(That's 41 characters.)*

### Description (long, supports basic formatting)

```
PhotoPro brings the kind of image editing you'd open Photoshop or Lightroom for — directly into Figma. Work on any layer with an image fill, see your changes live, and apply the result in place or as a new layer.

✨ 8 ONE-CLICK PRESETS
Auto, Pop, Warm, Cool, Cinematic, Vintage, B&W, and Faded. Start with a polished result, tweak from there.

🎛 18 PROFESSIONAL ADJUSTMENTS

BASIC
• Brightness & Contrast
• Exposure (stops, offset, gamma)
• Color & Vibrance
• Hue / Saturation
• Clarity & Dehaze

TONE
• Levels (input/output black & white, gamma)
• Curves (RGB + per-channel, monotone-cubic interpolation)
• Channel Mixer

COLOR
• Color Balance (shadows / midtones / highlights)
• Photo Filter (15 presets)
• Color Lookup (10 cinematic LUTs)
• Selective Color (9 ranges, relative & absolute CMYK)

EFFECTS
• Black & White (with tint)
• Grain
• Gradient Map
• Invert
• Posterize
• Threshold

🖼 PHOTOSHOP-STYLE WORKFLOW
• Large preview on the left, adjustment panel on the right.
• Drag the slider OR drag the label to scrub (hold Shift for fine control).
• Double-click any label to reset to default.
• Hold the Compare button or press Space to flash the original.
• Apply or Apply as new — your choice.

🔒 PRIVATE BY DESIGN
PhotoPro runs entirely inside the plugin. No network access, no telemetry, no cloud uploads. Your images never leave your browser.

🌟 OPEN-SOURCE
MIT licensed. Report issues or contribute on GitHub:
https://github.com/EliteArrow/photopro-figma-plugin
```

### Category
```
Photo effects
```
*(In Figma's dropdown this typically shows as **Image** or **Photo effects** — pick whichever exists. **Image** is the fallback.)*

### Tags (pick up to 5)
```
photo, image, color, filters, adjustments
```

### Support contact
Set this to your GitHub Issues URL or an email you check:
```
https://github.com/EliteArrow/photopro-figma-plugin/issues
```

### Files to upload

| Field | File | Notes |
|-------|------|-------|
| **Icon** | `icon.png` | 128×128 PNG, already in the repo |
| **Cover art** | `cover.png` | 1920×960 PNG, already in the repo |
| **Snapshot / preview** *(optional)* | A screenshot of the plugin running on a real image | Take this manually — open the plugin on a colorful photo, screenshot the whole window |

## After your plugin is approved

Once Figma sends you the approval email, your plugin gets a public Community URL that looks like:

```
https://www.figma.com/community/plugin/<plugin-id>/photopro
```

Come back and update the README to point to it. Here's the snippet to swap into `README.md`:

**Find this block (around line 38):**
````markdown
### From the Figma Community
*Coming soon.* This plugin is in preparation for Community submission.
````

**Replace with:**
````markdown
### From the Figma Community

[![Install on Figma Community](https://img.shields.io/badge/Figma_Community-Install-0d99ff?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/community/plugin/PASTE_YOUR_PLUGIN_ID_HERE)

In Figma, open **Resources → Plugins → Search for "PhotoPro"** and click **Run**. Or [install from the Community page](https://www.figma.com/community/plugin/PASTE_YOUR_PLUGIN_ID_HERE).
````

You can also add a badge near the top of the README under the project title — same shields.io URL.

## Publishing updates later

When you release a new version:

1. Bump the version in `CHANGELOG.md` (move things from `[Unreleased]` to `[1.1.0]` or whatever).
2. **Plugins → Development → Manage plugins in development → PhotoPro → Publish new release.**
3. Write a short changelog note in the release form (Figma shows it on the listing).
4. Re-review for updates is usually much faster than the first review.

## Common review feedback to expect

These are things the Figma team sometimes flags. None are showstoppers, but worth being ready for:

- **Naming conflicts.** If "PhotoPro" is already taken by an existing plugin, you'll need to pick a variant ("PhotoPro Studio", "PhotoPro for Figma", etc.).
- **Cover image clarity.** If reviewers can't tell what the plugin does from the cover, they may ask for a different one. Yours shows the brand mark + tagline + chips — should be clear, but be ready to iterate.
- **Description claims.** Anything like "the best" or "the only" usually gets asked to be toned down.

Good luck! 🚀
