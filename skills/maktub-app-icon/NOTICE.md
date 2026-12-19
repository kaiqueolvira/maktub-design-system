# Notice

This skill is a fork of **logo-design** by kaankiziltug
(https://github.com/kaankiziltug/logo-design-skill, commit `9e92d677c1c4b971c13f492d62d81a3de7d27442`),
released under the MIT License (see `LICENSE`).

Changes in this fork (Maktub):
- New: `scripts/glossy.py`, `scripts/wordmark.py`, `references/estudo-arquetipos.md`, `scripts/app_icon_kit.py`, `scripts/recipe_sheet.py`, `references/glossy-style.md`,
  `assets/glyphs/` (original sample glyphs), `assets/demo/`.
- `SKILL.md` rewritten for glossy app icons in the Maktub design system.
- `scripts/svglib.py`: the logo library path falls back to `MAKTUB_LOGO_LIBRARY` or an installed upstream skill.
- Removed: the 1,432-logo reference library (third-party trademarks, not covered by the MIT license),
  `scripts/search_library.py`, `scripts/build_catalog.py`, `references/library-guide.md`.
- Bundled font: Ubuntu Sans ExtraBold/Bold (`assets/fonts/`), under the Ubuntu Font Licence 1.0 (`assets/fonts/UFL-1.0-UbuntuSans.txt`).
