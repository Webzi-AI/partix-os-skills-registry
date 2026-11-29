---
name: ui-perspective-stills
description: Make 5–8 still images (PNG, 3840×2160) that show a product's real UI on a tilted plane, with depth of field, light falloff and grain. Captures the running app's DOM and CSS, frames it with a 3D camera and renders each still from HTML. Use when asked for a perspective shot, tilted or angled UI screenshots, isometric UI, product shots, a hero image, or social or marketing stills of a screen or feature. Not for videos.
---

# UI Perspective Stills

## Running it here

- There is no Google Chrome on these machines. Use the machine's Chromium, or run
  `npx playwright-core install chromium` in the project folder, and pass its path in `CHROME`
  to every script (`CHROME=/path/to/chrome node scripts/render.cjs …`).
- Capture only a test copy of the app on `127.0.0.1`, started by the project's own script, with
  made-up data (`partix-os-screen`, "A test copy on this machine").
- Never write the app's address or the current version's address in `shots.config.json`: they
  carry an access key. Never capture the current version.
- Keep the project folder outside every repository. Hand the stills in as files of the work item.

The output is a set of 5–8 stills, all from the same captured UI. The product's own interface is the subject; the camera, focus and light make it feel photographed rather than screenshotted.

Everything is rendered from HTML. Never take a screenshot of the live app and tilt it: the stage redraws the captured page in 3D, so text stays sharp at any angle.

## 1. Set up the project

1. Make a project folder outside the product's source tree. Copy `scripts/` from this skill into it, copy `scripts/stage.html` to `index.html`, and run `npm i playwright-core`.
2. Copy `examples/demo-project/project.js` and `shots.config.json` as the starting point. Keep the structure (`PAGE`, `cleanChrome`, `BUILD`, `afterBuild`, state functions, `STILLS`, `FLAT_STATE`); replace the pages, builders, data and shots.
3. Never hand-draw a replica of the UI. Capture it (§2). A hand-built copy drifts from the product within days, and every font, border and badge has to be redone; the capture gets all of them right for free.

## 2. Capture the real UI

1. Run the product's dev server from the branch with the final UI. Ask which branch if it isn't clear.
2. Capture with test or disconnected accounts only. The capture saves page DOM to disk; a logged-in session would save real names, balances and IDs.
3. List every screen in `shots.config.json` → `pages`. Find real URLs by visiting the index page and reading its links; pick records with the richest content (an order with several line items beats an empty one).
4. Popovers, menus and results that need an interaction go in `popovers` (click a selector, type text, capture a selector). Type a full identifier when the product only resolves full ones.
5. Run `node scripts/capture.cjs`. It saves each page's DOM, the compiled CSS and the fonts it references, and bundles `capture/data.js`. A font count of zero means the product uses system fonts or the font URLs failed; check before going on.

## 3. Prepare the pages

Rows that show in a shot need content. Set it in the captured DOM:
- Rows: clone a captured row as a template and set each zone. Never rebuild rows from scratch.
- Record pages: set values by their label (`setDD(page, "Status", …)`). Labels are stable; positions are not.

Remove temporary chrome in `cleanChrome`: announcement banners, migration prompts, dev overlays. Keep the navigation and the product's own controls.

Check every scene flat before any camera work: `node scripts/flat.cjs`, then look at each `out/flat-<scene>.png`. Fix anything truncated, empty or duplicated. A flat page that looks wrong looks worse at an angle.

When the product itself clips or breaks something (a truncated timestamp, an overflowing label), fix it in the shot and report it as a product bug. Never silently ship the bug, never silently hide it.

## 4. Frame each shot

Aim from numbers: `node scripts/measure.cjs <scene> "dt=Label" "<selector>"` prints scene coordinates. Use them for `tx/ty` (camera target) and focus `fx/fy`. Never guess coordinates from a screenshot; guessed frames land on empty panel space.

Camera values:

```
Which framing?
├── Standard angle (feeds, tables, records): the default for every still of a set
│   rz -54…-60, rx 50…54, p 1450–1600, dz 540–680, the same values across the set
│   Why: spinning the page ~55° flat first, then tilting it back, leaves text running
│   up-right into depth at ~30–35° on screen and fills the frame. With rz around -30
│   the page recedes along its columns and half the frame is black.
└── Macro (a close read of one detail): dz 820–1000, depth band 110–170
    ├── Along a long value (hash, ID): rz -10…-14, rx 62–64, reads like a ticker
    ├── Across a table's columns: rz -4…-8, rx 58–60, rows recede up the frame
    ├── Across a feed: rz -56…-60, rx 55–57
    └── Label to value on a record: rz -18…-22, rx 56–58
```

Two moments on one page far apart (status at top, figures at bottom): two stills, one per moment.

Every shot must:
- Show UI to at least three of the four frame edges. One corner of black void is the look; more than one wastes the frame.
- Carry the subject at 40–60% of frame height, not at an edge.

Depth of field (fields on the camera, or a `focus` object): band 200–240, r1 560–620, r2 1100–1300, b1 2–2.2px, b2 6–6.5px for standard shots. Tighten the band to 110–170 and raise blur to 2.6–2.8 / 7.5–8 for macro. The focus point sits on the element the shot is about.

Each still has a `state()`: set the UI to one moment (a row just landed, a status just changed) with the project's state functions. The stage disables all CSS animations and transitions, so the still shows exactly that state.

### Unreleased pages

When the page isn't public yet, show the content without anything that names it. Hide the navigation bar, the page title or breadcrumb, the search field and the status bar. Hide them after `afterBuild` has measured the layout (set `display: none` on those elements), then re-run `measure.cjs`: the content moves up, so every camera target changes. With the header gone, the first content sits at the page's top edge, so frame it near the top-left corner of the screen. Centred, the empty space above the page fills half the frame.

## 5. Review, then render

1. Render the set at `SCALE=1`: `node scripts/render.cjs stills 1,2,…` writes `out/still-<n>.png` (`stills 1` is `STILLS[0]`).
2. Look at every still; tile them into one contact sheet with ffmpeg `xstack` when there are several. Fix framing, focus and state, and render again.
3. Render the final set: `SCALE=2 node scripts/render.cjs stills 1,2,…` for 3840×2160 PNGs.
4. Check the files' dimensions (`file out/still-*.png`): each is 3840×2160.

## Look

- Grain 2.5% opacity, seeded per still (the same still always gets the same grain). Heavier grain reads as a filter and bloats the file.
- Light: the far side darkens to 42% black along the depth gradient, the near side to 14%; vignette 38% at the corners.
- Stage background `#070605`; the captured page keeps its own surfaces and colours. Never recolour the UI.
