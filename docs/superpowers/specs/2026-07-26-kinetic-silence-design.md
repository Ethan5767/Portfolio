# Kinetic Silence — Live Portfolio Redesign

**Date:** 2026-07-26  
**Status:** Approved for implementation

## Goal

Replace the dark bento live site with the **Kinetic Silence** Apple-inspired concept as a static HTML/CSS/JS port, using real portfolio content and in-repo assets.

## Decisions

- Approach: faithful static port (no Tailwind CDN)
- Concepts cleanup: delete older concept HTMLs; keep cleaned stitch folder as reference
- Typography: Geist + Geist Mono (not Inter)
- Contact: LinkedIn CTA only (no fake email / discovery-call button)
- Project cards: text-led soft-gray squircles (no remote stock screenshots)

## Page structure

1. Glass nav — name, Work / About / Projects, `[ Connect → ]` → LinkedIn  
2. Hero — status + “AI Research & Development.” + vibe line + CTAs + profile-cutout + Seoul badge  
3. § 01 Technical Roots — tenure / languages / SKKU stats + expertise stack + italic quote  
4. § 02 Selected Work — RE:AI, Lee Serie, RAG Serey, RAG Tenbox, chhat, n8n-dashboard, intro-to-ai  
5. § 03 Philosophy — capybara line + real education timeline (SKKU / Daegu University / Beltei)  
6. Contact band — black full-bleed “Let’s build…” + LinkedIn  
7. Footer — © 2026 · LinkedIn · Top

## Visual system

- Surfaces: `#F9F9F9`, `#FFFFFF`, `#F5F5F7`
- Ink: `#1B1B1B` · secondary `#6E6E73`
- Accents: live green `#28CD41`, capybara gold `#A67C52` (sparse)
- Squircle `1.5rem`, glass nav blur, light Apple hover shadow
- Motion: scroll reveal, hero stagger, hover arrow / surface lift; respect `prefers-reduced-motion`

## Files

| Action | Path |
|--------|------|
| Rewrite | `index.html`, `styles.css`, `script.js`, `404.html` |
| Keep | `assets/*`, `vercel.json`, SEO files, README, CLAUDE.md |
| Delete | `concepts/bento-spatial.html`, `brutalist-mono.html`, `editorial-magazine.html`, `glass-aurora.html` |
| Keep reference | `concepts/stitch_sleek_apple_inspired_portfolio/` |

## Out of scope

- Framework / build step / Tailwind
- New photography beyond existing assets
- Changing custom domain or Vercel project config
