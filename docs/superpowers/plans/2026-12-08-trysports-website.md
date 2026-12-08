# Trysports Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A premium, mobile-first, prerendered 3-page marketing site (Home, About, Contact + 404) for Trysports, a multisports event management company in Coorg, deployable on Cloudflare Pages.

**Architecture:** Copy Ainora's toolchain and patterns (`/Users/k2a/GIT/ainorahospitality`): React 19 + Vite + Tailwind v4, `vite-react-ssg` prerenders each route to `dist/<route>/index.html`, all copy and images in `src/data/*.js`, a postbuild script for `404.html`/`sitemap.xml`/charset hoist, and an enquiry form that composes a WhatsApp/mailto message (no backend). New visual identity: "Stadium Night".

**Tech Stack:** react 19, react-router-dom 6, vite 8, vite-react-ssg 0.9, tailwindcss 4 + @tailwindcss/vite, Font Awesome (react-fontawesome, free-solid, free-brands), vitest + Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-08-trysports-website-design.md`

## Global Constraints

- Project root is `/Users/k2a/GIT/trysports` (not a git repo yet; Task 1 runs `git init`). Reference project is read-only: `/Users/k2a/GIT/ainorahospitality`.
- Same dependency set and versions as Ainora's `package.json` (copy it, change `name`/`description`).
- Pages and routes: `/`, `/about`, `/contact`, `/404`, `*` (NotFound). Nothing else.
- Brand: `BRAND = 'Trysports'`; `SITE_URL = 'https://trysports.in'` (apex, no www); location Coorg, Karnataka, India.
- Visual direction A "Stadium Night": near-black ground, one electric-lime accent, condensed uppercase display type, full-bleed photos with dark gradient, sports marquee.
- Components never hardcode copy: text lives in `src/data/*.js`.
- Every unconfirmed fact (phone, email, WhatsApp, address detail, stats, sports list, social links, photos, logo) carries a `TODO(client)` comment.
- Without JS the page must stay fully visible: `.reveal` hiding is gated on the `js` class on `<html>` (as in Ainora's `index.html`).
- Mobile first: layouts verified at 375px and 1280px widths.
- Photos: free Unsplash images, each URL must return HTTP 200 (verify with `curl -sI`) and every image has descriptive `alt`.
- Each commit message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

- Phone typed with spaces/`+91`/`0` prefix, or letters: validation normalises and rejects bad input (Task 2 test).
- Phone placeholder still unset: no dead `tel:`/`wa.me` links render; form falls back to email (Task 2 and Task 6 tests).
- Visitor without JS or with `prefers-reduced-motion`: content visible, no animation required (Task 3 test).
- Unknown URL such as `/services`: serves `404.html` with the custom page, not a blank shell (Task 7 build test).
- Very small screen (320px): header, hero headline and marquee don't overflow horizontally (Task 4/7 visual check).

---

### Task 1: Scaffold toolchain and empty routed shell

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `scripts/postbuild.mjs`, `public/_headers`, `public/robots.txt`, `src/main.jsx`, `src/routes.jsx`, `src/index.css`, `src/test/setup.js`, `src/test/render.jsx`, `src/pages/{Home,About,Contact,NotFound}.jsx` (stub `<h1>` each), `src/components/layout/Layout.jsx` (stub with `<Outlet/>`)
- Test: `test/build-output.test.js`

**Interfaces:**
- Produces: `routes` array exported from `src/routes.jsx`; `renderWithRouter(ui, { route })` from `src/test/render.jsx`; Tailwind theme tokens in `src/index.css` (see Step 3); postbuild `ROUTES` list for sitemap.

- [ ] **Step 1: `git init`**, copy `.gitignore`, `vite.config.js`, `scripts/postbuild.mjs`, `public/_headers`, `src/test/*` from Ainora. In `postbuild.mjs` set `SITE_URL = 'https://trysports.in'` and `ROUTES` to `/` (1.0), `/about` (0.8), `/contact` (0.8). In `_headers` drop the `/og-default.jpg` rule only if no OG image is generated; otherwise keep. `robots.txt` Sitemap line points to `https://trysports.in/sitemap.xml`.
- [ ] **Step 2: Create `package.json`** from Ainora's with `name: "trysports"`, description "Trysports: multisports event management, Coorg." Run `npm install`.
- [ ] **Step 3: `src/index.css`** with `@import "tailwindcss"` and an `@theme` block defining: colours `--color-pitch: #0A0B0D` (page), `--color-carbon: #121418` (cards), `--color-line: #23262D`, `--color-bone: #F4F5F0` (text), `--color-mist: #9BA1AB` (muted text), `--color-volt: #C6FF00` (accent), `--color-volt-deep: #A3D600`; fonts `--font-display: "Barlow Condensed"`, `--font-body: "Inter"`. Add `.reveal` rules copied from Ainora's `index.css`, gated by `html.js`. Add `@media (prefers-reduced-motion: reduce)` disabling transitions and the marquee animation.
- [ ] **Step 4: `index.html`**: copy Ainora's, change Google Fonts link to Barlow Condensed (600,700,800) + Inter (300,400,500,600), `theme-color` `#0A0B0D`, `<body class="bg-pitch text-bone">`, keep the `js` class script, favicon links point at `/brand/favicon.svg` (created in Task 3).
- [ ] **Step 5: `src/main.jsx`, `src/routes.jsx`** as in Ainora but with only Home, About, Contact, `404`, `*`. Stub pages render an `<h1>` with the page name.
- [ ] **Step 6: Write failing test** `test/build-output.test.js`: `describe.runIf(distExists)('build output')` asserting `index.html`, `about/index.html`, `contact/index.html`, `404.html`, `sitemap.xml` exist. Run `npm run build && npm test`; expected PASS for stubs.
- [ ] **Step 7: Commit** `chore: scaffold trysports site on Ainora toolchain`.

### Task 2: Data, SEO config and enquiry library

**Files:**
- Create: `src/data/site.js`, `src/data/seo.js`, `src/data/images.js`, `src/data/sports.js`, `src/data/stats.js`, `src/data/whyUs.js`, `src/data/about.js`, `src/lib/enquiry.js`, `src/lib/useReveal.js`
- Test: `src/lib/enquiry.test.js`

**Interfaces:**
- Produces from `site.js`: `BRAND`, `TAGLINE`, `SITE_URL`, `SITE_DISPLAY`, `PHONE_E164`, `PHONE_DISPLAY`, `WHATSAPP`, `EMAIL`, `ADDRESS` (`{locality:'Coorg', region:'Karnataka', country:'India', countryCode:'IN'}`), `ADDRESS_LINE`, `NAV` (`[{label,to}]` for Home/About/Contact), `EVENT_TYPES` (string[]: Tournament, League, Marathon / Run, Corporate Sports Day, School / College Meet, Adventure / Outdoor Event, Other), `SOCIALS` (`[{label, href, icon}]`, empty until supplied), `isPhoneConfigured(): boolean` (false while `PHONE_E164` contains `x`; ship placeholder `+91XXXXXXXXXX`).
- Produces from `seo.js`: `seo` map keyed `'/'`, `'/about'`, `'/contact'` → `{title, description}`; `DEFAULT_OG_IMAGE`; `organizationJsonLd()` returning an `Organization` schema object (name, url, areaServed Coorg, address, optional telephone only when configured).
- Produces from `images.js`: `HERO`, `ABOUT`, `SPORT_IMAGES`, each `{src, alt}` using verified Unsplash URLs.
- Produces from `enquiry.js` (ported from Ainora): `normalisePhone`, `validateEnquiry(fields) -> {valid, errors}`, `buildEnquiryMessage`, `buildWhatsAppUrl`, `buildMailtoUrl`, `telHref()`, `whatsappHref(text)`, `openEnquiry(url)`. Rename Ainora's `guests` field to `participants` everywhere (error: "Please enter a whole number of participants.").
- `sports.js` exports `SPORTS` (`[{name, icon, blurb}]`, 8 entries: Cricket, Football, Volleyball, Kabaddi, Marathon & Running, Badminton, Athletics, Adventure Sports). `stats.js` exports `STATS` (`[{value, label}]`, placeholder numbers). `whyUs.js` exports `WHY_US` (4 items). `about.js` exports `STORY` (paragraphs), `VALUES` (3 items).

- [ ] **Step 1: Write failing tests** in `src/lib/enquiry.test.js` (port Ainora's `enquiry.test.js`, adapt): `validateEnquiry` rejects name <2 chars, empty phone, `12345`, `abc`; accepts `+91 98765 43210`, `09876543210`; rejects bad email, allows empty email; rejects `participants: '0'` and `'abc'`, accepts `'250'`; `normalisePhone('+91 98765-43210') === '+919876543210'`; `buildEnquiryMessage` omits empty fields and starts with `New enquiry from the Trysports website`; `buildMailtoUrl` subject is `Event enquiry — Tournament` when `eventType` is `Tournament`; `isPhoneConfigured()` is false for the shipped placeholder and `telHref()` returns `null`.
- [ ] **Step 2: Run** `npx vitest run src/lib` — expect FAIL (modules missing).
- [ ] **Step 3: Implement** the data modules and `enquiry.js`/`useReveal.js` per Interfaces. Copy `useReveal.js` unchanged. Fill copy: write confident, specific sports-events copy (tournaments, leagues, marathons, corporate sports days, school meets); mark invented numbers and claims `TODO(client)`. Titles: Home "Trysports | Multisports Event Management in Coorg"; About "About Trysports | Sports Event Management, Coorg"; Contact "Contact Trysports | Plan Your Sports Event".
- [ ] **Step 4: Verify images:** for every URL in `images.js` run `curl -sI -o /dev/null -w "%{http_code}" <url>`; expect 200 for all, replace any that fail.
- [ ] **Step 5: Run** `npx vitest run src/lib` — expect PASS.
- [ ] **Step 6: Commit** `feat: add site data, SEO config and enquiry library`.

### Task 3: UI primitives and layout shell

**Files:**
- Create: `public/brand/favicon.svg`, `src/components/ui/{Logo,Button,Icon,Reveal,Section,SectionHeading,Seo,Marquee}.jsx`, `src/components/layout/{Header,MobileMenu,Footer,Layout}.jsx`, `src/components/contact/WhatsAppFab.jsx`
- Test: `src/components/layout/Header.test.jsx`, `src/components/ui/Reveal.test.jsx`

**Interfaces:**
- Consumes: `NAV`, `BRAND`, `telHref`, `whatsappHref`, `isPhoneConfigured` (Task 2); `useReveal` (Task 2); `seo`, `DEFAULT_OG_IMAGE` (Task 2).
- Produces: `<Logo variant="wordmark" | "mark" className />` — a clearly marked **placeholder** (lime "T" mark + "TRYSPORTS" wordmark as inline SVG/text) with a doc comment: replace body with `<img src="/brand/logo.svg">` when the real logo arrives; `<Button to|href|onClick variant="primary"|"ghost" size>`; `<Icon icon />` wrapper over FontAwesome; `<Reveal as delay className>`; `<Section id className tone="pitch"|"carbon">`; `<SectionHeading eyebrow title lead align>`; `<Seo path jsonLd />` (same output as Ainora's, using `SITE_URL`); `<Marquee items />` (CSS-only infinite scroll, duplicated track, `aria-hidden`); `Layout` default export with `<ScrollToTop/>`, Header, `<main id="main">`, Footer, WhatsAppFab (renders `null` when `whatsappHref()` is null).
- Header: sticky, transparent over hero then solid `bg-pitch/90 backdrop-blur` after scroll; desktop nav + "Plan your event" CTA; below `md` a menu button opening `MobileMenu` (full-screen overlay, focus-trapped, closes on route change and Escape). Skip-to-content link first in DOM.

- [ ] **Step 1: Write failing tests.** `Header.test.jsx`: renders links Home/About/Contact with correct `href`s; menu button has `aria-expanded="false"`, clicking sets `"true"` and shows the mobile nav; pressing Escape closes it. `Reveal.test.jsx`: with `IntersectionObserver` undefined, element gains `is-visible` after mount.
- [ ] **Step 2: Run** `npx vitest run src/components` — expect FAIL.
- [ ] **Step 3: Implement** components per Interfaces, porting Ainora's `Seo`, `Reveal`, `Layout`, `MobileMenu`, `WhatsAppFab` structure and restyling to the Stadium Night tokens. Footer: logo, one-line description, nav, `ADDRESS_LINE`, email, socials only if `SOCIALS` non-empty, copyright with current year.
- [ ] **Step 4: Run** `npx vitest run src/components` — expect PASS.
- [ ] **Step 5: Commit** `feat: add UI primitives, header, footer and layout`.

### Task 4: Home page

**Files:**
- Create: `src/components/home/{Hero,SportsMarquee,StatsBand,SportsGrid,WhyUs,CtaBand}.jsx`; Modify: `src/pages/Home.jsx`
- Test: `src/pages/Home.test.jsx`

**Interfaces:**
- Consumes: `Seo`, `Section`, `SectionHeading`, `Reveal`, `Button`, `Marquee`, `SPORTS`, `STATS`, `WHY_US`, `HERO`, `SPORT_IMAGES`, `organizationJsonLd` (Tasks 2-3).
- Produces: `Home` default export rendering `<Seo path="/" jsonLd={organizationJsonLd()} />` and, in order: Hero, SportsMarquee, StatsBand, SportsGrid, WhyUs, CtaBand.

- [ ] **Step 1: Write failing test** `Home.test.jsx` (render via `renderWithRouter`): exactly one `h1`; hero CTA link to `/contact`; every sport name from `SPORTS` is in the document; each `STATS` label rendered; all `img` elements have non-empty `alt`.
- [ ] **Step 2: Run** `npx vitest run src/pages/Home.test.jsx` — expect FAIL.
- [ ] **Step 3: Implement.** Hero: min-height `100svh`, `HERO` image full-bleed with `bg-gradient-to-t from-pitch` overlay, `h1` in `font-display` uppercase at `clamp(3rem, 11vw, 9rem)`, lime accent word, subline, primary CTA "Plan your event" → `/contact` and ghost CTA "Our sports" → `#sports`. Sports grid: 2 columns mobile, 4 desktop, image cards with hover zoom and lime underline. Stats: 2x2 mobile, 4-up desktop, large condensed numerals. CtaBand: lime background with dark text, CTA to `/contact`.
- [ ] **Step 4: Run** the test — expect PASS.
- [ ] **Step 5: Commit** `feat: add home page`.

### Task 5: About page

**Files:**
- Create: `src/components/ui/PageHero.jsx`; Modify: `src/pages/About.jsx`
- Test: `src/pages/About.test.jsx`

**Interfaces:**
- Consumes: `STORY`, `VALUES`, `ABOUT`, `ADDRESS_LINE`, `CtaBand` (reuse from Task 4), `Seo`.
- Produces: `PageHero({ eyebrow, title, lead, image })` (shorter hero for inner pages, used by About and Contact); `About` default export with `<Seo path="/about" />`.

- [ ] **Step 1: Write failing test** `About.test.jsx`: one `h1`; story paragraphs from `STORY` rendered; each `VALUES` title rendered; text containing "Coorg" present; link to `/contact` present.
- [ ] **Step 2: Run** — expect FAIL.
- [ ] **Step 3: Implement** PageHero, story section (image + text split, stacked on mobile), values (3 cards), Coorg base block, `CtaBand`.
- [ ] **Step 4: Run** — expect PASS.
- [ ] **Step 5: Commit** `feat: add about page`.

### Task 6: Contact page and enquiry form

**Files:**
- Create: `src/components/contact/{EnquiryForm,ContactDetails}.jsx`; Modify: `src/pages/Contact.jsx`
- Test: `src/components/contact/EnquiryForm.test.jsx`

**Interfaces:**
- Consumes: `EVENT_TYPES`, `isPhoneConfigured`, `validateEnquiry`, `buildWhatsAppUrl`, `buildMailtoUrl`, `openEnquiry` (Task 2); `PageHero` (Task 5).
- Produces: `EnquiryForm` default export (no props). Fields: name, phone, email, eventType (select of `EVENT_TYPES`), date, participants, message. Labels linked via `htmlFor`; errors in `role="alert"` with `aria-describedby`/`aria-invalid` set; submit validates, then calls `openEnquiry(buildWhatsAppUrl(fields))` when `isPhoneConfigured()` else `openEnquiry(buildMailtoUrl(fields))`; shows a success note after.

- [ ] **Step 1: Write failing tests** (port Ainora's `EnquiryForm.test.jsx`): submitting empty form shows name and phone errors and does not call `window.open`; invalid phone `12345` shows the phone error; valid submit with placeholder phone config opens a `mailto:` URL containing `EMAIL`; typing in a field clears its error; each input is reachable by its label text.
- [ ] **Step 2: Run** `npx vitest run src/components/contact` — expect FAIL.
- [ ] **Step 3: Implement** form (dark inputs, lime focus ring, `inputmode="tel"` on phone, `autocomplete` attributes, ≥44px tap targets) and `ContactDetails` (email link, phone/WhatsApp links only when `telHref()`/`whatsappHref()` non-null, `ADDRESS_LINE`, "Based in Coorg, working across Karnataka" with `TODO(client)` for service area). Contact page: `<Seo path="/contact" />`, `PageHero`, two-column layout (stacked on mobile).
- [ ] **Step 4: Run** — expect PASS.
- [ ] **Step 5: Commit** `feat: add contact page and enquiry form`.

### Task 7: 404, build verification, polish and docs

**Files:**
- Modify: `src/pages/NotFound.jsx`, `test/build-output.test.js`, `public/` (add `og-default.jpg`, 1200x630)
- Create: `README.md`

**Interfaces:**
- Consumes: everything above.

- [ ] **Step 1: Extend failing build test**: after `npm run build`, assert each page's HTML contains its own `<title>` (from `seo`), `<link rel="canonical" href="https://trysports.in/…">`, `og:title`, and a single `application/ld+json` on Home; assert `index.html` is >20,000 bytes and contains `Cricket` (prerendered, not an empty shell); `404.html` contains the 404 page copy; `sitemap.xml` lists exactly 3 `<loc>` entries; `<meta charset` is the first element in `<head>`.
- [ ] **Step 2: Implement NotFound** (large condensed "404", short line, button home). Generate `public/og-default.jpg` (1200x630, dark ground, wordmark; e.g. via `sips`/ImageMagick if present, else a cropped Unsplash hero).
- [ ] **Step 3: Run** `npm run build && npm test` — expect all PASS, build prints three postbuild lines.
- [ ] **Step 4: Visual check:** run `npm run preview`, screenshot `/`, `/about`, `/contact` at 375px and 1280px (Playwright MCP). Confirm no horizontal scroll at 320px, readable contrast, hero and marquee render, mobile menu opens. Fix issues found.
- [ ] **Step 5: README.md**: commands, deploy on Cloudflare Pages (build `npm run build`, output `dist`), where each `TODO(client)` lives (`site.js`, `images.js`, `stats.js`, `Logo.jsx`), how to swap the logo.
- [ ] **Step 6: Commit** `feat: add 404, build checks, docs`.
