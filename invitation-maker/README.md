# Invitation Maker — editable template kit (Fabric.js)

Six cricket, five birthday and seven housewarming invitation designs turned into dynamic templates. Every piece of text is its own layer with a unique ID; the website fills the layers from its input fields, and the background image is never touched.

```
invitation-maker/
├── engine/
│   ├── invitation-engine.js     ← the library (loads templates, replaces text, auto-fit, export)
│   └── invitation-editor.css    ← styles for the editor page
├── lib/fabric.min.js            ← Fabric.js 6.9.1 (MIT)
├── fonts/                       ← self-hosted WOFF2 fonts + fonts.css + fonts.json (all OFL)
├── templates/
│   ├── index.json               ← registry of all templates (add new ones here)
│   ├── template.schema.json     ← JSON Schema for template.json
│   └── cricket/<template-id>/
│       ├── original.jpg         ← your original artwork, byte-for-byte unchanged
│       ├── background.jpg       ← text-free background used under the layers
│       ├── template.json        ← layer configuration (IDs, positions, fonts, colours, limits)
│       ├── template.svg         ← editable SVG: <image id="background"> + one <text id="…"> per layer
│       ├── preview.png / .jpg   ← render with the default text
│       └── sample-custom-text.jpg (5 templates) ← render with long, different text (auto-fit test)
└── demo/
    ├── index.html + app.js      ← full editor: gallery, form, style panel, exports, template builder
    └── minimal.html             ← smallest possible integration
```

## Run it

The engine loads JSON with `fetch`, so open it over HTTP, not `file://`:

```bash
cd invitation-maker
python3 -m http.server 8080      # or: npx serve .
# open http://localhost:8080/demo/
```

## Templates

| ID | Design | Text layers |
|---|---|---|
| cricket-01 | Premier Cricket League – Tournament Call | 8 |
| cricket-03 | Cricket Premier League – Night Match (new background) | 12 |
| cricket-04 | Turf Box Cricket Tournament (new background) | 12 |
| cricket-05 | Campus Cricket League (new background) | 12 |
| cricket-06 | Friends Eleven – Grand Final (new background) | 9 |
| cricket-09 | Aflatoon Premier League | 21 |
| birthday-01 | Pink Floral Arch Birthday | 11 |
| birthday-02 | Blue Teddy First Birthday | 11 |
| birthday-03 | Lavender Princess Birthday | 11 |
| birthday-04 | Pink Girl & Kitty Birthday | 10 |
| birthday-05 | Pink Gingham Cake Birthday | 9 |
| housewarming-01 | Paisley Cottage Griha Pravesh | 9 |
| housewarming-02 | Ivory Rose Crown Housewarming | 10 |
| housewarming-03 | Golden Lantern Rose Housewarming | 12 |
| housewarming-04 | Blush Arch Lantern Housewarming | 11 |
| housewarming-05 | Palace Arch Lantern Housewarming | 12 |
| housewarming-06 | Lavender Lantern Housewarming | 11 |
| housewarming-07 | Sage Leaf Arch Housewarming | 11 |

## Integrating with your website

```html
<link rel="stylesheet" href="/invitation-maker/fonts/fonts.css">
<script src="/invitation-maker/lib/fabric.min.js"></script>
<script src="/invitation-maker/engine/invitation-engine.js"></script>

<canvas id="card"></canvas>
<input data-field="venue">

<script>
  const inv = await InvitationEngine.load(document.getElementById('card'),
      '/invitation-maker/templates/cricket/cricket-01/template.json',
      { editable: true, displayWidth: 480 });

  document.querySelectorAll('[data-field]').forEach(el =>
    el.addEventListener('input', () => inv.setValue(el.dataset.field, el.value)));
</script>
```

To build the form automatically from the template, use `inv.fields()`. It returns `[{id, label, type, default, maxLines…}]`, as in `demo/app.js`.

### API

| Method | What it does |
|---|---|
| `InvitationEngine.load(canvas, url, opts)` | Load a template. `opts`: `editable`, `displayWidth`, `values`, `state` |
| `inv.fields()` | Editable layers, in form order |
| `inv.setValue(id, text)` / `setValues({...})` | Replace a layer's text in place (auto-fit runs) |
| `inv.getValues()` | Current text of every layer |
| `inv.setStyle(id, {fontFamily, fontWeight, fontStyle, fontSize, fill, textAlign, charSpacing, maxLines, left, top, width, angle})` | Per-layer overrides |
| `inv.resetField(id)` / `inv.resetAll()` | Back to the template defaults |
| `inv.select(id)` | Select a layer on the canvas |
| `inv.getState()` / `inv.setState(state)` | Save/restore a user's design (store this JSON in your database) |
| `inv.toDataURL({format:'png'\|'jpeg', quality, multiplier})` | Final export at the original resolution (`multiplier: 2` = double size) |
| `inv.toSVG({embedBackground})` | Editable SVG export |
| `inv.on('change'\|'select'\|'style', fn)` | Events |
| `inv.addField()` / `removeField()` / `toTemplateConfig()` | Template builder helpers |

### Text markup

- `[[text]]` uses the layer's `highlightColor`, e.g. `SGC [[MOHALI]]`.
- `{{text}}` uses `highlight2Color`, e.g. `{{DAY}} & [[NIGHT]]`.
- `\n` (a new line in a textarea) starts a new line.

### How auto-fit works

Each layer has a box (`width`, `maxLines`, `maxHeight`). `fontSize` is the design size and acts as the maximum. When the text is longer, the engine:

1. Wraps it onto up to `maxLines` lines.
2. Then shrinks the font step by step, down to `minFontSize`.
3. As a last resort, condenses the text horizontally.

Text never spills out of its box, so it doesn't run into neighbouring layers. Layers whose original was all capitals have `uppercase: true`, so typed text matches the design.

### On-canvas editing (`editable: true`)

- **Drag** a layer to move it.
- **Corner handles** change the text size.
- **Side handles** change the box width.
- **Rotate handle** rotates the layer.
- **Double-click** to type directly on the card.

All changes are stored as overrides in `getState()`.

## Adding a new background

**Option A: template builder (no code)**

1. Open the demo and click **Template builder**.
2. Choose your background image, then add layers by ID (`bride_name`, `groom_name`, `date`, `venue` …).
3. Drag and size each layer, and pick its font, colour and alignment in the style panel.
4. Click **Export template.json**.
5. Create `templates/<category>/<new-id>/` containing `background.jpg`, `original.jpg` and the exported `template.json`.
6. Add an entry to `templates/index.json`.

**Option B: by hand.** Copy an existing `template.json` and edit the fields. `templates/template.schema.json` documents every property.

The background must already be text-free where the dynamic text goes. If your artwork has text baked in, remove it in an image editor first (Photoshop Generative Fill / content-aware fill), then save that as `background.jpg`.

## About the backgrounds in this kit

- **cricket-03 … cricket-06** now use fully text-free backgrounds supplied by the owner (no old-text smudges). Their text layers were laid out fresh for these backgrounds; `original.jpg` is the same background.

- `original.jpg` is your file, unchanged.
- `background.jpg` for **cricket-02 … cricket-09** is the `clean/` version from your repository. In some flat panels that clean version still showed faint old letters: the button and website bars (02), the date/time/entry panels and phone row (09), the prize boxes, dates and contact line (08), the quote and slogan (03), the info bar (05), the date/venue boxes (06) and the venue pill (07). Only those letter pixels were filled in. The "SEASON 01" white label box in 08 was rebuilt from the original by removing just the navy letters.
- `background.jpg` for **cricket-01** is the original with its flat navy text area filled in the same navy.
- **Remaining limitation:** your clean versions have visible smudges where large titles were removed: the yellow/white brush banners in 02, 05, 07, 08 and 09, the red/yellow banners in 07, and the yellow "₹3,000" brush in 08. The new text covers most of them. For a perfect result, retouch those `background.jpg` files in an image editor. Same size = no config change needed.

## About the birthday templates

`birthday-01` … `birthday-05` come from an editable SVG pack. The background image inside each SVG is `background.jpg`, and every `<text>` element became a field with the same font, size, colour, letter-spacing and position. Their fonts (Great Vibes, Playfair Display, Pacifico, Fredoka, Cinzel, Dancing Script, Quicksand; all SIL Open Font License) are in `fonts/` and listed in `fonts.css`. The thin divider line under "turns 21" in birthday-01 is drawn into its background.

## About the housewarming templates

`housewarming-01` … `housewarming-07` are blank backgrounds supplied without any text. All wording (Griha Pravesh, Quran Khwani / Dua, party) was written for them and laid out between each background's own divider ornaments. Names, dates, addresses and phone numbers are samples.

## Fonts

Self-hosted WOFF2 (all SIL Open Font License; licence copies are in each font folder): Anton, Bebas Neue, Oswald, Barlow Condensed, Poppins, Montserrat, Roboto Condensed, Hind (Devanagari), Teko, Permanent Marker.

The original posters use fonts that aren't available, so each layer uses the closest free match. Size, width (`scaleX`), letter spacing, rotation, colour, outline and shadow were then calibrated against the original text. Poppins (cricket-01) matches exactly.
