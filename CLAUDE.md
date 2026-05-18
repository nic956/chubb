# Chubb Cookies

## Overview
Marketing landing page for Chubb Cookies, a Brisbane-based New York-style cookie brand. Single-page site covering their product range, story, and newsletter signup. No e-commerce backend — all CTAs and nav links are currently placeholder hrefs.

## Stack
- Static HTML/CSS/JS, no build step
- Fonts: Google Fonts (Fraunces + DM Sans) via preconnect
- Icons: inline SVG throughout

## Structure
- `index.html` — single entry point, full page
- `css/tokens.css` — design tokens (colors, fonts, sizing vars)
- `css/style.css` — all component styles; loads after tokens.css
- `js/main.js` — five init functions: tabs, review carousel, mobile nav, newsletter, fade-in observer
- `images/logo.png` — only real image asset; all product/hero images are placeholder gradients

## Commands
- Local preview: open `index.html` directly, or `npx serve .`
- Deploy: `/deploy-vps` — PM2 process: `[TBD]`

## Project-specific conventions
- Light theme (cream/chocolate/caramel palette) — this site is intentionally light, not dark
- `css/tokens.css` must be loaded before `css/style.css` in index.html
- Product card visibility is controlled by JS: cards default to `display:none`, JS adds `.visible` on tab click
- `.fade-in` utility is in `css/style.css` under `/* ── UTILITIES */`; triggered by IntersectionObserver in main.js
- `#f0e8dc` on `.story-text` is a one-off tint, intentionally not tokenised — it's a local variation of `--cream`

## Known quirks
- All nav links, CTAs, and footer links are `href="#"` — no pages or routing exist yet
- All product images are CSS gradient placeholders with "Photo coming soon" text — only `logo.png` is a real asset
- Hero section has no photograph — animated concentric rings placeholder only
- Story section right panel is a gradient placeholder, no image
- Newsletter form has no backend — submit shows a client-side "You're in!" message only (no Formspree, no Resend)
- `more-card-bg` divs use inline `style="background: ..."` — gradient colours are intentional art direction, not token violations
- `footer-bottom` flex wrapper uses an inline `style="display:flex; gap:1.5rem;"` — minor, flagged for cleanup if the footer is ever reworked
