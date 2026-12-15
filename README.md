# Label Designer for Niimbot B21

A browser app for designing labels and printing them on a Niimbot B21 (203 dpi, black & white).
Plain HTML/JS: no install, no build step, works offline.

**▶ Use it online: https://azurekid.github.io/niimbot-label-designer/** (Chrome or Edge on a computer, or Chrome on
Android, for Bluetooth printing; any browser for designing and PNG export).

## Run it

Use the link above, or run it from your own copy: open `index.html` in Chrome or Edge to design and export labels.

For **direct Bluetooth printing**, the page must be served from `localhost` (Web Bluetooth needs a secure origin):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in Chrome or Edge. Safari and Firefox have no Web Bluetooth (on iPhone/iPad see below).

## What it does

- **✚ New label**: a guided path in 4 steps: label size → pick a design (with previews) → type your text (live
  preview) → print over Bluetooth, download the PNG, or keep designing in the editor. It opens by itself on the first visit.
- **▦ Templates**: a searchable gallery of every template, previewed at the current label size.
- Label size picker (first and default: **T50\*30, 50 × 30 mm = 400 × 240 px**).
- **Themes**, grouped by category in the theme picker, the template gallery and the New label wizard. Category
  **Celebrations**: Christmas, Birthday, Wedding, Valentine's Day, Easter, Thanksgiving and Back to School. Each has
  66 decorations, 21 themed borders (+ 5 basic ones) and 49 templates (+ Blank).
  - Christmas includes the *Gingerbread garland* ribbon (also the "Gingerbread garland (top)" border), and every piece
    of it is a decoration of its own: polka-dot tree, bell (line), mitten, puffy star, bow, garland loop, leafy branch.
  - Birthday has number candles and number balloons 0–9 for any age (e.g. *Sweet Sixteen*, *Forty & Fabulous*).
  - In the six newer themes some decorations are generated variants of the hand-drawn ones (in a badge circle, as a
    trio, with sparkles, or as a pair), named e.g. "Cupcake badge".
- Sidebars can be resized by dragging the handle next to them (double-click hides/shows one); the tile-size slider
  makes the decoration tiles bigger or smaller.
- Text (any installed font, bold/italic, alignment, auto-fit, white-on-black), images (auto-dithered), basic shapes.
- Drag, resize, rotate, snap to centre, layers, undo/redo, autosave, save/open designs as `.json`.
- The preview *is* the print: what you see is the exact 1-bit image. "Sharp" (threshold) or "Dither" mode.
  Zoom "Actual size" shows the label at its real millimetre size (exact if your screen scaling is standard).

## Printing

**Export PNG (reliable path).** Gives a 400 × 240 px pure black/white PNG tagged at 203 dpi, so anything that
honours DPI prints it at exactly 50 × 30 mm. Print it from any app that can send an image to the B21,
for example the official Niimbot app (image import) or the NiimBlue web app (https://niim.blue).

**Print over Bluetooth (experimental).** Re-implements the community protocol from niimbluelib
(main, Dec 2026). B21 printers differ by hardware revision, so the app has several print methods
(Export & print › Method):

| Method | For | Difference |
|---|---|---|
| Automatic | — | picks by the model ID the printer reports; if a classic-B21 job gets no answer to *Page start*, it retries with "B21 newer (L2B)" |
| B21 classic (V1) | model 768 | niimbluelib `B21_V1` |
| B21 newer (L2B) | model 769 | repeats *Page start* / *Page end* until the printer accepts them |
| B1-style | B21 C2B (775) | 7-byte print start, status polling |
| B21 Pro (V4) | model 785 | 9/13-byte packets, status polling |

The method that worked is remembered. If printing fails: open "Bluetooth log", press **Copy log** and share it.
Requirements: Chrome or Edge on a computer or Android, on `http://localhost` or an `https` address
(a phone opening `http://<computer-ip>:8000` is *not* secure, so Bluetooth is blocked there).
Close the Niimbot phone app first: the printer accepts only one Bluetooth connection.

**iPhone and iPad.** Apple doesn't allow Web Bluetooth in Safari, and every iOS browser (Chrome too) uses Safari's
engine, so no web page can print directly from them. The app shows two ways instead:

- **⇪ Share** opens the share sheet with the label as a PNG at the exact label size (203 dpi): pick the Niimbot app,
  or *Save Image* and add it as a picture in the Niimbot app. In the New label wizard the print button becomes
  *Share to the Niimbot app*.
- Or open the page in **Bluefy – Web BLE Browser** (free in the App Store), which does have Web Bluetooth; there
  *Connect printer* works as on Android. *Copy link for Bluefy* puts the address on the clipboard.

**Resolution.** The B21 prints at 203 dpi, the B21 Pro at 300 dpi. The app reads the model and printhead width
when it connects (shown in the status line) and renders the label at the printer's own resolution, so it
always comes out at the real label size. If a print comes out too small or too large, set **Resolution**
by hand and use **Test label**: it prints a frame on the label edge and a 20 mm ruler.

Notes:
- The B21 printhead is 48 mm wide, so a 50 mm label has about 1 mm per side that can't be printed.
  **Fit to printable width** (on by default) shrinks the design about 4 % so nothing is cut off. Turn it off to print
  at exact size; the blue dashed lines then show where the cut-off is.
- **Move down / Move right** correct a printer whose print is slightly off-centre.
- **Calibrating:** press **Alignment test**. It prints an oversized pattern; on each side the first number you can
  read is how many mm are cut off there. Put the side value in *Unprintable at each side*, and move the print down
  by the top value (or right by half the left/right difference). Measured on this B21: sides 1.5 mm, top 0.5 mm,
  so the defaults are *Unprintable* 1.5 mm and *Move down* 0.5 mm.
- If prints come out rotated, set `printRotate: 90` on the size in `js/sizes.js`.

## Print quality

The printer has a fixed 203 dpi grid (8 dots per mm), so the printed image is always 400 × 240 dots
for 50 × 30 mm. To get the best out of it, the app draws everything at 4× resolution and decides each dot
from how much of it is covered, so curves and text edges land on the best dot. Photos are dithered
(Atkinson for crisp results, Floyd–Steinberg for smoother tones) while text stays sharp next to them.
Raise **Threshold** if very thin script lines break up; lower it if text looks too heavy.
**View › Sharp** is for designing; **View › Printer dots** shows the exact printed dots.

## Phones and tablets

The layout adapts to small screens: the label stays at the top and the tools sit behind the
**Add / Edit / Export & print** tabs at the bottom. Handles are larger on touch screens.

## Add a label size

Add one line to `js/sizes.js`:

```js
LD.registerSize({ id: 'T30x15', name: 'T30*15 (30 × 15 mm)', widthMm: 30, heightMm: 15 });
```

Pixels are calculated as mm × 8. Optional: `labelType` (1 = gaps, 2 = black mark, 3 = continuous), `printRotate`.

## Add a theme

The quickest way is the kit (`js/themes/kit.js`), which the Celebrations themes (other than Christmas) use; see
`js/themes/birthday.js`:

- `K.draw` has drawing helpers (heart, star, leaf, flower, bow, balloon, egg, sparkle, fill/outline painting).
- `K.variants(decorations, keys, 66)` adds badge / trio / sparkle / pair versions until the theme has 66 decorations.
- `K.borders({ key: [name, style, options] })` builds borders from decorations, with the styles `corners`, `rows`,
  `chain`, `garland`, `scatter`, `framed`, `bunting`, `topbottom` and `dashframe`, or pass your own draw function.
- `K.templates([[name, layout, border, font, title, subtitle, [decorations], extra], …])` builds templates from
  layouts (`left`, `right`, `center`, `flank`, `banner`, `row`, `big`, `tag`, `name`, `ribbon`, `jar`, `duo`), keeps them
  clear of the border and scales them to every label size. Font letters: S script, F serif, P display, R rounded,
  B block, C clean, H handwriting, D doodle, K chalk, M marker.
- `K.theme({ id, name, accent, fonts, decorations, borders, templates })` registers it in *Celebrations*; pass
  `category` for another group.

Decoration keys must be unique across all themes, so give them a prefix (`bd_`, `wd_`, …).

Or write a theme by hand:

1. Copy `js/themes/christmas.js` to e.g. `js/themes/yourtheme.js` and change `id`, `name`, `accent`, `fonts`.
2. Replace `decorations`. Each one is
   `{ name, viewBox: [w, h], draw(ctx, o) }`, drawn with canvas calls in viewBox coordinates.
   Ink is already black; `o.outline` says whether the user chose the outline style; use `o.paper` (white) for cut-outs.
   SVG paths also work: `ctx.fill(new Path2D('M10 10 L90 10 …'))`.
3. Replace `borders`: `{ name, draw(ctx, W, H, el, api) }`, where `el.margin` / `el.thickness` are user settings
   and `api.deco(ctx, key, x, y, size, {rot, flip})` draws any decoration.
4. Replace `templates`: `{ name, build(size) }` returning a list of elements (see the helpers `T`, `D`, `B`).
5. Add `<script src="js/themes/yourtheme.js"></script>` in `index.html` after `kit.js`, and register with
   `LD.registerTheme({ …, category: 'Celebrations' })` (themes without a category go under *Other*).

A theme can also be extended from a second file: `js/themes/christmas-more.js` does `LD.getTheme('christmas')` and adds
decorations, borders and templates. Its templates are laid out on a 400 × 240 grid and scaled to every label size.

Template fonts may be a chain, `'Bradley Hand|Segoe Print|Comic Sans MS|cursive'`: the first font installed on the
computer is used, so the same template works on a Mac, Windows and Android.

Designs may mix decorations from different themes; basic shapes and borders (`js/themes/basic.js`) are always available.

## Files

| File | Purpose |
|---|---|
| `js/core.js` | size/theme registries |
| `js/sizes.js` | label sizes |
| `js/themes/*.js` | themes (decorations, borders, templates); Christmas is spread over `christmas.js`, `christmas-more.js`, `christmas-extra.js` and `christmas-templates.js`; `birthday.js`, `wedding.js`, `valentine.js`, `easter.js`, `thanksgiving.js`, `school.js` |
| `js/themes/kit.js` | shared helpers for building themes (drawing, variants, border styles, template layouts) |
| `js/render.js` | draws a design at printer resolution and converts to black & white |
| `js/niimbot.js` | experimental B21 Bluetooth driver |
| `js/app.js` | the editor UI |

## Contributing

Issues and pull requests are welcome, especially new themes (birthday, Easter, kitchen jars…), label sizes, and
reports of which print method works on your printer model. A theme is one JavaScript file; see "Add a theme" above.

## Credits and disclaimer

- The Bluetooth protocol is based on the community reverse-engineering in
  [niimbluelib](https://github.com/MultiMote/niimbluelib) (MIT). No code is copied; the driver is a re-implementation.
- All artwork (decorations, borders, templates) is drawn in code in this repository.
- This is an independent project. It is not affiliated with, endorsed by or supported by NIIMBOT. "Niimbot" and
  "B21" are used only to say which printers it works with.

## License

[MIT](LICENSE)
