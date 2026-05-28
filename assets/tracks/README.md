# Track SVG assets (FREE)

This project ships with two example SVG outlines:
- `monaco.svg`
- `monza.svg`

## How to add more tracks (still free)
1) Obtain an SVG circuit outline from a free/redistributable source (e.g., official media kits that allow reuse, Wikimedia Commons, or your own traced SVG).
2) Ensure it is a single continuous outline path (or a group) sized to a viewBox.
3) Save it into this folder.
4) Update `src/app/config.js` to map OpenF1 `circuit_short_name` / `meeting_name` to the SVG file.

## Important
- Keep SVG simple (paths only), no external images.
- Monaco must look like Monaco, Monza like Monza: use real outlines.
