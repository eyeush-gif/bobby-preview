# Deploying the preview

Hosted on GitHub Pages from the `gh-pages` branch: https://eyeush-gif.github.io/bobby-preview/

To update after changes:

```bash
GITHUB_PAGES=true npm run build   # writes ./out with basePath /bobby-preview
# then publish ./out (plus an empty .nojekyll file) to the gh-pages branch
```

`npm run dev` serves the same previews locally on port 3100 (no base path).
