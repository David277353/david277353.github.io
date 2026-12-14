# Portfolio (Next.js → GitHub Pages)

## Run it locally
```bash
npm install
npm run dev          # http://localhost:3000, live reload while you edit
```
All content lives in `data/profile.ts`. Screenshots go in `public/images/`, resume at `public/resume.pdf`.

## 0. Create the repo
Public repo named exactly `<username>.github.io` (lowercase) → site at `https://<username>.github.io`.
Any other repo name (e.g. `portfolio`) → site at `https://<username>.github.io/portfolio/`, and you must
uncomment `basePath: "/portfolio"` in `next.config.ts`.

```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

## Method A, the "easy way": push the build to a gh-pages branch
```bash
npm run deploy       # = next build → add .nojekyll → push /out to the gh-pages branch
```
GitHub: Settings → Pages → Source: **Deploy from a branch** → `gh-pages` / `(root)`.
You re-run `npm run deploy` every time you change something.
`.nojekyll` matters: without it Pages runs Jekyll, which ignores the `_next/` folder → unstyled page.

## Method B, the "hard way" (recommended): GitHub Actions
GitHub: Settings → Pages → Source: **GitHub Actions**.
`.github/workflows/deploy.yml` then builds and deploys on every `git push` to `main`. Watch it in the Actions tab.

Only ONE method is active at a time: whichever the Pages "Source" setting points to.

## Troubleshooting
| Symptom | Cause |
|---|---|
| Page has no styling | Branch deploy without `.nojekyll` |
| 404 on a subpage | `trailingSlash: true` missing |
| Images/CSS broken on `/portfolio/` URL | `basePath` not set for a project page |
| Build error about a server feature | API routes, cookies, middleware don't work with `output: "export"` |
