# flor .

A portfolio case study page for **Flor**, an imagined fragrance campaign: studio photography and creative direction by Mackenzie Clark, with product images made with generative AI.

The page is plain HTML and CSS, built from the "Desktop" frame (1280px wide) of the Flor Figma file.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Layout

Every element sits where it does in Figma at every screen size. The `--x`, `--y`, `--w` and `--h` values on each element are the Figma positions and sizes in pixels, and they scale down evenly when the window is narrower than 1280px, so phones show the same design in miniature.

## Photos

The photos live in `img/` (Figma layer name in brackets):

| File | Figma layer |
| --- | --- |
| `model-standing.jpg` | IMG_2756 1 |
| `bottle-tall.jpg` | Frame 27 (bottle with label) |
| `model-seated.jpg` | flor 3 1 |
| `model-portrait.jpg` | flor 1 2 |
| `model-full.jpg` | flor 4 1 |
| `model-crouching.jpg` | Frame 28 (flor squat) |
| `model-closing.jpg` | flor 2 1 |

These were generated with AI in Figma (gpt-image) for the campaign, in the same flor bottle and palette:

| File | Shows |
| --- | --- |
| `windowsill-home.jpg` | The bottle on a sunlit windowsill |
| `product-family.jpg` | 100ml, 50ml and 15ml bottles on a plinth |
| `technical-drawing.jpg` | Packaging line drawings |
| `shared-table.jpg` | Friends passing the bottle across a table |
| `flat-lay.jpg` | The bottle on linen with petals and lace |

Each was exported from Figma as JPG at 2x, so the 20% tint overlays and bottle labels are baked in, then recompressed (quality 80, max 2000px wide).
