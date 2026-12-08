# Trysports

Marketing site for Trysports, a multisports event management company based in
Coorg, Karnataka. Pages: Home, About, Contact (plus a 404).

React + Vite + Tailwind v4, prerendered to static HTML with `vite-react-ssg`,
deployed on Cloudflare Pages. Same toolchain as the Ainora Hospitality site.

## Commands

```bash
npm install
npm run dev      # dev server (client-rendered)
npm run build    # prerender every route to dist/, then run postbuild
npm run preview  # serve the built output
npm test         # vitest
```

`npm test` includes assertions against `dist/` (titles, canonicals, JSON-LD,
sitemap, 404). They skip with a warning if you have not built yet, so run
`npm run build` first.

`npm run preview` serves the home page for slash-less URLs such as `/about`, so
you will see a hydration warning there. Use `/about/` locally. Cloudflare Pages
serves the correct file for both.

## Deploy on Cloudflare Pages

Build command `npm run build`, output directory `dist`. `postbuild` copies the
404 page to `dist/404.html` and writes `sitemap.xml`. Custom domain: add
`trysports.in` under the Pages project's Custom domains tab.

## Before launch: `TODO(client)`

Search the source for `TODO(client)`. The main ones:

| What | Where |
|---|---|
| Logo (currently a placeholder mark) | `src/components/ui/Logo.jsx`, `public/brand/favicon.svg` |
| Phone, WhatsApp, email, address, socials | `src/data/site.js` |
| Photos (free Unsplash placeholders) | `src/data/images.js`, `src/data/sports.js` |
| Stats numbers | `src/data/stats.js` |
| Sports list | `src/data/sports.js` |
| About story and values | `src/data/about.js` |
| Social share image | `public/og-default.jpg` (1200x630) |
| Map location | `src/components/contact/ContactDetails.jsx` |

While the phone number is a placeholder (`+91XXXXXXXXXX`), no `tel:` or
WhatsApp links are rendered and the enquiry form opens an email instead. Fill in
the real number in `site.js` and they all switch on.

## Swapping the logo

Put the file in `public/brand/` and change the body of `Logo.jsx` to render an
`<img>`. Header, mobile menu and footer all use that one component.

## Editing content

Copy and imagery live in `src/data/`. Components read from those files and
never hardcode text.
