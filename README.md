# Under His Eyes
Static site for GitHub Pages (Settings > Pages > deploy from branch, root).
Test locally with a server (e.g. `python -m http.server`); opening index.html directly will not load chapters.

- **Logo / flash images:** replace files in `assets/logo` and `assets/flash` (same names), then bump `v` in `js/config.js`.
- **Add a chapter:** add `chapters/chapter-N.html` and one line in `js/config.js`.
- **Art / audio:** put files in `assets/art` / `assets/audio` and set `art` / `audio` for that chapter in `js/config.js`.
