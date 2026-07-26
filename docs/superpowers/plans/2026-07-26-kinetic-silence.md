# Kinetic Silence Portfolio Implementation Plan

> **For agentic workers:** Execute task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Ship the Kinetic Silence concept as the live static portfolio, with real content and a cleaned concepts folder.

**Architecture:** Single-page static site at repo root. Design tokens and layout in `styles.css`; markup in `index.html`; scroll reveal (+ optional Seoul clock) in `script.js`. No build step, no CDN UI frameworks.

**Tech Stack:** HTML, CSS custom properties, vanilla JS, Google Fonts (Geist + Geist Mono), existing `assets/`

## Global Constraints

- Stay static: edit root HTML/CSS/JS only; no `package.json` or Tailwind CDN
- Preserve SEO: canonical, OG/Twitter, JSON-LD Person, favicon
- Use in-repo assets only for profile/OG (`assets/profile-cutout.png`, etc.)
- No Inter; use Geist + Geist Mono
- No fake email; LinkedIn is primary CTA
- Delete older concept HTMLs; keep stitch folder as reference
- Respect `prefers-reduced-motion`

---

### Task 1: Rewrite `index.html`

**Files:**
- Modify: `index.html`

**Produces:** Full Kinetic Silence markup with live-site content and section ids `#work`, `#about`, `#work-projects`, `#contact`

- [x] **Step 1:** Replace body with Kinetic Silence structure
  - Keep head meta / OG / Twitter / JSON-LD / fonts (Geist only) / `styles.css`
  - Nav: Work → `#work-projects`, About → `#about`, Projects → `#work-projects`, Connect → LinkedIn
  - Hero: live green status, headline, italic sub, CTAs, `assets/profile-cutout.png`, Seoul badge
  - § 01 Technical Roots: 2.4 yrs, 03 languages, '23 SKKU, expertise list from skills, vibe quote
  - § 02 Selected Work: all real projects (RE:AI flagship + live chip; others text-led)
  - § 03 Philosophy: capybara copy + education timeline matching current facts
  - Contact: black band, LinkedIn CTA
  - Footer: © 2026, LinkedIn, Top
  - Skip link → `#main`
  - Load `script.js` defer

- [x] **Step 2:** Verify anchors and LinkedIn URLs match current site

---

### Task 2: Rewrite `styles.css`

**Files:**
- Modify: `styles.css` (full replace)

**Produces:** Light mono design system matching DESIGN.md tokens

- [x] **Step 1:** Replace dark bento CSS with Kinetic Silence tokens and layout
  - `:root` colors, radii, spacing, type scale
  - Glass fixed nav
  - Hero 12-col grid (stack on mobile)
  - Metric / expertise / project / timeline / contact / footer / 404 styles
  - `.reveal` + `.reveal.active` transitions
  - Focus-visible, skip-link, reduced-motion media query

- [x] **Step 2:** Spot-check mobile margins (24px) and desktop (64px / 1200px max)

---

### Task 3: Update `script.js` and `404.html`

**Files:**
- Modify: `script.js`
- Modify: `404.html`

**Produces:** Scroll reveals for `.reveal`; light-theme 404

- [x] **Step 1:** Rewrite `script.js` to observe `.reveal`, add `.active`, honor reduced motion; optional Seoul clock if `#clock` exists
- [x] **Step 2:** Update `404.html` theme-color to `#f9f9f9`, fonts to Geist only, keep using `/styles.css` notfound styles

---

### Task 4: Clean `concepts/`

**Files:**
- Delete: `concepts/bento-spatial.html`, `concepts/brutalist-mono.html`, `concepts/editorial-magazine.html`, `concepts/glass-aurora.html`
- Keep: `concepts/stitch_sleek_apple_inspired_portfolio/` (DESIGN.md, code.html, screen.png as reference)

- [x] **Step 1:** Delete the four older concept HTML files
- [x] **Step 2:** Confirm stitch folder remains

---

### Task 5: Verify locally

- [x] **Step 1:** Serve with `python3 -m http.server 8000`
- [x] **Step 2:** Open `/` and `/404.html` — check hero, sections, mobile width, no console errors, images load from `/assets/`
