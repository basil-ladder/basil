# Ruby/Jekyll mess
Ruby is not backwards-compatible, and the version used is no longer supported.

To develop or test the site locally, run `./serve`. It uses GitHub's Pages container, serves http://localhost:4000 and
rebuilds when a file changes. Scripts in `src/` need `npm run build` (or `npm run dev`) as well.


# Pages
The pages in the root use `_layouts/beta.html` with `_includes/beta-head.html` and `beta-header.html` (no w3.css, no Font Awesome font).
Their scripts are in `src/beta/`, built to `assets/js/beta/`. The name "beta" is left over from before they replaced the classic pages.

The classic pages are in `classic/`, with scripts in `src/` built to `assets/js/`. They stay until they break; Build Orders exists only there.
`beta/` holds forwarding pages, so links shared during the beta still work.

Icons on the new pages come from `assets/icons.svg`. To add one, put its Font Awesome name in `scripts/build-icons.mjs` and run `npm run icons`.

Tests for the scripts in `src/beta/` are in `test/` and run with `npm test` (Vitest with a simulated browser page).
Most tests load a whole beta script with sample data, because the scripts render as soon as they load.
