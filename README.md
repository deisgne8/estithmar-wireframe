# Estithmar website wireframe

Interactive website prototype with 52 routes, dropdown navigation, content filters, embedded case studies and leadership profiles, downloadable resources and responsive layouts.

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

## Cluster structure

Five group pages and fourteen business pages follow the client scope: Healthcare (1),
Elegancia Services (6), Contracting & Industries (10), Ventures (1), and Capital (1).
The cluster overview is additional to those 19 pages. Projects and case studies sit within
each group and business page. Healthcare organisations, CESCO, Al Bidda and the six
Ventures properties link directly to their existing websites. Capital links to its dedicated site.

## Prototype behaviour

Forms prepare email drafts; they do not send automatically. Careers, vendor and market services
use their existing external destinations. The Arabic page is an RTL entry template.
Concept PDFs contain their draft status. This prototype is not the official corporate website.
