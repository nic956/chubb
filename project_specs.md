# Project Specs

## What it does
Chubb Cookies is a Brisbane-based New York-style cookie brand. This site is their marketing landing page — it presents the product range (individual cookies, boxes, seasonal), tells the brand story, and captures newsletter signups. It is currently a prototype/design build: no live e-commerce, no order flow, no backend. The immediate goal is to get it production-ready and deployed under a real domain.

## Tech Stack
- Framework: Static HTML/CSS/JS, no build step
- Styling: Plain CSS with tokens (css/tokens.css + css/style.css)
- Auth: None
- Database: None
- Hosting: VPS 134.199.175.190 via Nginx

## Pages & User Flows
- `/` — Full marketing landing page: announce bar, nav, hero, social proof + review carousel, product tabs (Cookies / Boxes / Seasonal), brand story, feature pills, category cards, newsletter signup, footer

## Data Models
N/A — static site. Product data is hardcoded in HTML.

## Third-Party Services
- Google Fonts (Fraunces + DM Sans) — loaded via CDN, no API key needed
- Newsletter: currently mock only — [CHOOSE: Formspree / Resend / Mailchimp / other before launch]

## Deployment
- Process name (if PM2): [PM2 PROCESS NAME]
- Deploy command: `/deploy-vps`
- Domain: [DOMAIN]

## Done means
- [ ] Domain configured and resolving to VPS
- [ ] Nginx config pointing to C:\projects\chubb (or equivalent VPS path)
- [ ] PM2 process named and running (or static serve confirmed)
- [ ] All nav links wired to real destinations (or pages built)
- [ ] Hero photograph replaces placeholder rings
- [ ] Product photography replaces all gradient placeholders
- [ ] Story section photo added
- [ ] Newsletter form connected to real backend (Formspree or equivalent)
- [ ] Social links (Instagram, Facebook, TikTok) updated with real URLs
- [ ] No remaining `href="#"` placeholders on live pages
