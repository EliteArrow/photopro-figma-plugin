# Changelog

All notable changes to PhotoPro will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - Initial release

### Added
- 18 image adjustments organised into Basic / Tone / Color / Effects tabs.
- 8 one-click "Quick looks" presets: Auto, Pop, Warm, Cool, Cinematic, Vintage, B&W, Faded.
- Photoshop-style split layout: large preview on the left, adjustments panel on the right.
- Drag-to-scrub slider labels with double-click reset and per-section reset.
- Hold-to-compare (button or Space bar) with stage badge.
- Apply / Apply as new / Reset all controls.
- GitHub button in the app bar links out to the repo via `figma.openExternal`.

### Engineering
- Monotone cubic Hermite (Fritsch–Carlson) Curves interpolation.
- Separable box-blur Clarity & Dehaze with midtone masking.
- True Photoshop-style Levels with input/output mapping and gamma.
- Procedural Color Lookup presets (lift / gain / contrast / sat / tint).
- 9-range Selective Color with relative and absolute CMYK modes.

### Limitations (known)
- `CROP` scaleMode fills are replaced as `FILL` after Apply.
- `.cube` LUT file import not yet supported.
- Apply on very large images is single-threaded and can briefly lock the UI.
