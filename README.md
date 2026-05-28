# F1 Telemetry Dashboard (OpenF1) — Static / GitHub Pages

## What this is
A production-structured, **static** web app (no backend) that shows:
- Live timing + track map + weather + race control + team radio (OpenF1)
- Historical session replay with time scrubber (OpenF1)

## Requirements
- Any modern browser (Chrome/Edge/Firefox)
- A GitHub account (for GitHub Pages)

## Run locally (easiest)
Because browsers block module imports from `file://`, run a tiny local server:

### Option A (recommended): VS Code + Live Server
1) Install VS Code
2) Install extension "Live Server"
3) Open this folder
4) Right-click `index.html` → "Open with Live Server"

### Option B: Python
If you have Python installed:
- Python 3:
  `python -m http.server 5173`
Then open: http://localhost:5173/f1-telemetry-openf1/

## Deploy to GitHub Pages (no coding)
1) Create a new GitHub repository, e.g. `f1-telemetry-openf1`
2) Upload all files/folders exactly as provided
3) In GitHub repo: Settings → Pages
4) Source: "Deploy from a branch"
5) Branch: `main` and folder: `/ (root)`
6) Wait 1–3 minutes
7) Your site URL will appear there

## Update later
- Edit files in GitHub (web editor) or re-upload changes.
- If you add new track SVG files, place them in `assets/tracks/` and update `src/app/config.js` mapping.

## Notes about OpenF1
OpenF1 is public and free. Live endpoints are subject to rate limits and occasional data gaps.
This app is defensive: it will not crash if a field is missing, and will show "—" where data is unavailable.
