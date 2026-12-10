# Trysports

Marketing site for Trysports, a multisports event management company based in
Bangalore, Karnataka. Pages: Home, About, Contact (plus a 404).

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

## Logo

The master file is `public/logo.png`. The site uses web-sized copies in
`public/brand/` (600px wide, trimmed):

- `logo-light.{webp,png}`: "SPORTS" recoloured to bone, for the dark site background
- `logo.{webp,png}`: original colours, for light backgrounds (`<Logo tone="dark" />`)
- `favicon-48.png`, `apple-touch-icon.png`: logo on a dark square

Header, mobile menu and footer all render `src/components/ui/Logo.jsx`; pass a
height class to resize it (e.g. `<Logo className="h-14" />`). If the logo
changes, regenerate these files from the new master.

## Editing content

Copy and imagery live in `src/data/`. Components read from those files and
never hardcode text.
