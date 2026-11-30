# Estithmar website wireframe

Interactive website prototype with 64 routes, dropdown navigation, content filters, project and leadership profiles, downloadable resources and responsive layouts.

**Website:** https://deisgne8.github.io/estithmar-wireframe/

## Edit and preview

- `src/content.json`: website content and destinations.
- `src/app.js` and `src/features.js`: routing, rendering and interactions.
- `src/website.css`: presentation and responsive styles.
- `assets/`: downloadable resources and logo files.

Build with Python 3 (no dependencies):

```sh
python3 src/build.py
python3 -m http.server 8765
```

Open http://localhost:8765/. Commit the rebuilt `index.html` with source changes.
GitHub Pages publishes the root of `main`. `.nojekyll` preserves the static site as supplied.
Hash-based routing works under the repository Pages path without server rewrites.

## Prototype behaviour

Forms prepare email drafts; they do not send automatically. Careers, vendor and market services
use their existing external destinations. The Arabic page is an RTL entry template.
Concept PDFs contain their draft status. This prototype is not the official corporate website.
