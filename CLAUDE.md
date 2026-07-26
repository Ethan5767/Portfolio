# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A static portfolio site for Kimtong Peng (AI Research & Development Lead at NeWwave), deployed on **Vercel**.

Primary files at the repo root:

- `index.html` — markup and content
- `styles.css` — all styles
- `script.js` — small client script
- `404.html` — custom not-found page
- `assets/` — images and favicon
- `vercel.json` — static deploy settings (`framework: null`, clean URLs, cache headers)

There is no build step and no `package.json`. Design explorations live in `concepts/` and are not linked from the live site.

## Architecture conventions

- Keep the site static: prefer editing HTML/CSS/JS at the root rather than introducing a framework.
- Layout sections are anchor-linked from the top nav by `id` (e.g. `#work`, `#about`, `#work-projects`, `#contact`). When adding a section, wire up both the section `id` and the matching `<a href="#...">` in `.nav-links`.
- Design tokens and layout primitives live in `styles.css` (`:root` variables, `.btn`, `.shell`, section layout). Reuse existing classes before inventing new ones.
- Absolute asset paths in `404.html` use leading `/` so they resolve from any URL depth on Vercel.

## Deploy notes

- Vercel serves the root as a static site. Do not add a build command unless you intentionally introduce tooling.
- Custom domain: `ethan5767.info` — configure in the Vercel dashboard (Domains), not via a `CNAME` file (that was for GitHub Pages).
- Preview locally with `python3 -m http.server 8000` and open `http://localhost:8000`.

## Assets

Profile and OG images are in `assets/`. Prefer durable in-repo files over time-signed remote URLs (e.g. LinkedIn CDN), which expire.

## No build / test / lint tooling

There is no `package.json`, test suite, linter, or formatter. Don't invent those unless asked; edit the static files and reload the browser to verify.
