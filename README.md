# Kimtong Peng — Portfolio

Personal portfolio site for **Kimtong Peng** — BA Mechanical Engineering, Sungkyunkwan University; AI Research & Development Lead at NeWwave. Based in Seoul.

Live site: [ethan5767.info](https://ethan5767.info)

## Stack

Static HTML with external CSS and a small JS file. No build step, no framework, no npm dependencies.

```
.
├── index.html          # main page
├── styles.css          # site styles
├── script.js           # light interaction (magnetic CTA)
├── 404.html            # custom not-found page
├── robots.txt
├── sitemap.xml
├── vercel.json         # Vercel static deploy config
├── assets/             # images and favicon
├── concepts/           # unused design explorations (not linked)
├── CLAUDE.md
└── README.md
```

## Develop locally

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or open `index.html` directly in a browser.

## Deploy (Vercel)

This repo is ready for Vercel as a static site (`framework: null` in `vercel.json`).

### Option A — Git integration (recommended)

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com/new), import the repo.
3. Leave Framework Preset as **Other**; no build/install commands needed.
4. Deploy. Every push to `master` / `main` redeploys production.

### Option B — CLI

```sh
npx vercel        # preview
npx vercel --prod # production
```

### Custom domain

In the Vercel project → **Settings → Domains**, add `ethan5767.info` (and `www` if you use it). Point DNS as Vercel instructs (usually an A/CNAME record). Canonical URLs in `index.html`, `sitemap.xml`, and `robots.txt` already use `https://ethan5767.info/`.

`404.html` at the project root is served automatically for unknown paths.

## Editing content

Edit `index.html` for copy and structure, `styles.css` for look, `script.js` for behavior. Nav anchors should match section `id`s (`#work`, `#about`, `#work-projects`, `#awards`, etc.).

## Assets

Hero and OG imagery lives in `assets/`. Keep web-ready files (≤ ~500 KB where practical). Original camera dumps stay out of the repo via `.gitignore`.
