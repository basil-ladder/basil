# Ruby/Jekyll mess
Ruby is not backwards-compatible, and the version used is no longer supported.

To develop or test the site locally, run `./serve`. It uses GitHub's Pages container, serves http://localhost:4000 and
rebuilds when a file changes. Scripts in `src/` need `npm run build` (or `npm run dev`) as well.


# Pages
Pages in the root use `_layouts/main.html` with `_includes/main-head.html` and `main-header.html` (no w3.css, no Font Awesome font).
Their scripts are in `src/`, built to `assets/js/`.

The classic pages are in `classic/`, with scripts in `src/classic/` built to `assets/js/classic/`. They stay until they break;
Build Orders exists only there.

Pointing at a replay's eye icon plays a small preview (`src/replaypreview.js`). The preview comes from a
[bwroom release](https://github.com/Bytekeeper/bwroom/releases), which `.github/workflows/pages.yml` adds when it publishes the page.
To try it locally, unpack that release's `bw-preview.zip` into `assets/preview/`.

Icons on the main pages come from `assets/icons.svg`. To add one, put its Font Awesome name in `scripts/build-icons.mjs` and run `npm run icons`.

Tests for the scripts in `src/` are in `test/` and run with `npm test` (Vitest with a simulated browser page).
Most tests load a whole page script with sample data, because the scripts render as soon as they load.
