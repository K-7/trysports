# Trysports website: design

## Intent
Premium, mobile-first marketing site for **Trysports** (trysports.in), a multisports event management company based in Coorg. Goal: look like a serious sports-events brand and turn visitors into enquiries.

## Scope
Three prerendered pages: **Home `/`**, **About `/about`**, **Contact `/contact`**, plus a 404 page.

## Non-goals
Blog, CMS, booking/payments, backend, gallery or services pages (later), real testimonials/stats (not supplied).

## Anti-goals
Generic template look; blank page if JS fails; invented facts presented as real.

## Stack (same as ainorahospitality)
React 19, Vite, Tailwind v4, react-router, `vite-react-ssg` (static prerender per route), Vitest, Font Awesome icons. Deployed on Cloudflare Pages. Reuse Ainora's `scripts/postbuild.mjs` (404.html, sitemap.xml, charset hoist), `public/_headers`, `robots.txt`, and the `src/data/*.js` content pattern (components never hardcode copy).

## Approaches considered
- **A. Stadium Night (chosen, my call):** near-black, one electric-lime accent, condensed uppercase headings, full-bleed action photos, sports marquee. Premium-sports feel; boldest.
- B. Clean Arena: white/navy, corporate. Safe but forgettable.
- C. Coorg Heritage: green/gold. Too close to Ainora, less athletic.

## Design
- **Home:** full-screen hero (headline, "Plan your event" CTA), sports marquee, stats row, sports covered, why-us, CTA band.
- **About:** story, Coorg base, approach/values.
- **Contact:** enquiry form (reuse Ainora's enquiry logic), WhatsApp floating button, location, email/phone.
- **Shared:** sticky header with mobile menu, footer, scroll-reveal that degrades to visible without JS.
- **SEO:** per-route title, description, canonical, Open Graph, `Organization` JSON-LD with Coorg address, generated sitemap.
- **Logo:** single placeholder component/file, swapped by replacing one asset.
- **Photos:** free Unsplash images, listed in `src/data/images.js` with alt text.

## Placeholders (marked `TODO(client)`)
Logo, photos, stats numbers, phone, email, WhatsApp number, social links, exact address, sports list.

## Left to the builder
Exact lime shade, font pairing (condensed display + clean sans), spacing, animation details, test coverage matching Ainora's.
