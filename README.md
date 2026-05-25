<p align="center">
  <img src="icon-512.png" width="120" alt="PhotoPro logo" />
</p>

<h1 align="center">PhotoPro</h1>

<p align="center">
  <strong>Photoshop-style image adjustments, right inside Figma.</strong><br>
  Non-destructive previews · 18 adjustments · 8 one-click presets · runs entirely offline.
</p>

<p align="center">
  <a href="https://www.figma.com/community/plugin/1640068221068852863"><img src="https://img.shields.io/badge/Figma_Community-Install-0d99ff?style=flat&logo=figma&logoColor=white" alt="Figma Community" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg?style=flat" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/network-none-success?style=flat" alt="No network access" />
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#adjustments">Adjustments</a> ·
  <a href="#contributing">Contributing</a> ·
  <a href="https://github.com/EliteArrow/photopro-figma-plugin/issues">Report an issue</a>
</p>

---

<p align="center">
  <img src="cover.png" alt="PhotoPro cover" width="100%" />
</p>

<p align="center">
  <img src="cover-2.png" alt="PhotoPro in action" width="100%" />
</p>

## What it does

PhotoPro brings the kind of image editing you'd reach for Photoshop or Lightroom for — directly into Figma, working on any layer with an image fill. Tweak exposure, push vibrance, layer Curves and Selective Color, drop a film-grain finish, and apply the result back to the original layer or as a new layer next to it.

Everything runs locally in your browser. **No network access, no telemetry, no cloud uploads.**

### Highlights

- **18 adjustments** covering light, tone, color, and effects
- **Live preview** that updates as you drag
- **Photoshop-style sliders**: drag the label to scrub, double-click to reset
- **Hold-to-compare** (button or Space key) flashes the original
- **8 quick looks** — Auto, Pop, Warm, Cool, Cinematic, Vintage, B&W, Faded — for one-click results
- **Pro-grade engineering** — monotone-cubic Curves, separable box-blur Clarity, true Levels with gamma and output mapping

## Install

### From the Figma Community

[![Install on Figma Community](https://img.shields.io/badge/Figma_Community-Install-0d99ff?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/community/plugin/1640068221068852863)

In Figma, open **Resources → Plugins → Search for "PhotoPro"** and click **Run**. Or [install from the Community page](https://www.figma.com/community/plugin/1640068221068852863).

### Development install (run locally)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/EliteArrow/photopro-figma-plugin.git
   ```
2. Open **Figma Desktop** (development plugins only work in the desktop app).
3. Menu: **Plugins → Development → Import plugin from manifest…**
4. Select the `manifest.json` from the cloned folder.
5. The plugin will appear under **Plugins → Development → PhotoPro**.

## Usage

1. Select a layer with an image fill (rectangle, frame, ellipse, or any shape with an image pasted/dragged into it).
2. Run **Plugins → PhotoPro**.
3. The window opens with a large preview on the left and the adjustment panel on the right.

### Quick looks

The top row of the panel has eight one-click presets. Each one resets everything first, then applies a tasteful set of adjustments. Start here if you're not sure what you want.

| Preset      | What it does |
|-------------|--------------|
| ✨ Auto     | Mild contrast + vibrance lift |
| 💥 Pop      | More contrast, vibrance, and clarity |
| 🔥 Warm     | Warming photo filter |
| ❄️ Cool     | Cooling photo filter |
| 🎬 Cinematic | Cinematic color lookup |
| 📷 Vintage  | Vintage LUT + subtle grain |
| ⚫ B&W      | Black & white conversion |
| 🌫 Faded    | Muted, faded lookup |

### Sliders

- **Drag the slider** or **drag the label horizontally** to scrub the value (Photoshop-style). Hold **Shift** to fine-tune.
- **Double-click** the label or value, or click the small **↺** icon, to reset to default.
- Click the number field and type a value directly.

### Apply

- **Apply** bakes the result into the existing fill.
- **Apply as new** drops an adjusted copy of the layer next to the original — useful for comparison or non-destructive workflows.
- **Reset all** in the top bar clears every adjustment in one click.

### Compare

Hold the **Compare** button in the top bar — or hold the **Space** bar — to flash the original image while you work.

## Adjustments

PhotoPro ships 18 adjustments organized into four categories:

| Category    | Adjustments |
|-------------|-------------|
| **Basic**   | Brightness/Contrast · Exposure · Color & Vibrance · Hue/Saturation · Clarity & Dehaze |
| **Tone**    | Levels · Curves · Channel Mixer |
| **Color**   | Color Balance · Photo Filter · Color Lookup · Selective Color |
| **Effects** | Black & White · Grain · Gradient Map · Invert · Posterize · Threshold |

### Implementation notes

- **Curves** use Fritsch–Carlson monotone cubic Hermite interpolation, so segments never overshoot between control points.
- **Clarity** uses a midtone-masked unsharp mask over a separable box-blur low-pass.
- **Levels** is true Photoshop-style: input black/white, gamma, and output mapping.
- **Selective Color** offers both *relative* and *absolute* CMYK adjustments across 9 color ranges.
- **Color Lookup** presets are procedural (lift / gain / contrast / saturation / tint). Real `.cube` LUT files are not yet supported.

## Known limitations

- Image fills with `scaleMode: "CROP"` are replaced as `FILL` after apply — the crop transform is lost. Re-crop after applying if needed. *(Tracked in [#1](https://github.com/EliteArrow/photopro-figma-plugin/issues/1).)*
- Apply on very large images (>4000 px) takes a few seconds; the preview always runs at downscaled resolution for interactivity.
- Multi-image-fill layers: the plugin operates on the first image fill only.

## Architecture

```
manifest.json   → Figma plugin manifest
code.js         → Main thread; talks to the Figma API, reads/writes image fills
ui.html         → All UI + the pixel-processing engine (Canvas-based)
icon.png        → 128×128 plugin icon for the Figma Community listing
icon-512.png    → High-res copy for the README and cover image
```

- The main thread (sandbox) reads bytes from the selected node's image fill, hands them to the UI iframe, then on Apply receives the processed PNG bytes back and swaps the image hash on the fill.
- The UI iframe does all pixel work on a Canvas — no `eval`, no remote code.
- No build step. Plain ES2017 JS, plain CSS. Open `ui.html` and read.

## Contributing

PhotoPro welcomes contributions! See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the full guide. In short:

- 🐛 [Report a bug](https://github.com/EliteArrow/photopro-figma-plugin/issues/new?template=bug_report.md)
- ✨ [Request a feature](https://github.com/EliteArrow/photopro-figma-plugin/issues/new?template=feature_request.md)
- 🛠 Fork, branch, PR

### Good first issues

- Real `.cube` LUT file import for Color Lookup
- Preserve `CROP` transform after Apply
- Chunked Apply pipeline so the UI stays responsive on huge images
- Save/load adjustment presets as JSON
- Drag-reorder adjustments in the stack

## License

[MIT](LICENSE) — do whatever you want, just keep the copyright notice.

## Changelog

See [`CHANGELOG.md`](CHANGELOG.md).

---

<p align="center">
  Made with ❤️ for the Figma community.
</p>
