import { describe, it, expect } from 'vitest'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { seo } from '../src/data/seo.js'

/**
 * Guards the prerender decision: without this, SSG can silently degrade to an
 * empty SPA shell and the SEO quietly stops working.
 *
 * Requires `npm run build` first. Skips itself when dist/ is absent.
 */
const DIST = resolve(process.cwd(), 'dist')
const read = (path) => readFile(resolve(DIST, path), 'utf8')

const distExists = await access(resolve(DIST, 'index.html')).then(
  () => true,
  () => false,
)

if (!distExists) {
  console.warn('[build-output] dist/ not found. Run `npm run build` to exercise these assertions.')
}

const PAGES = {
  'index.html': { path: '/', canonical: 'https://trysports.in' },
  'about/index.html': { path: '/about', canonical: 'https://trysports.in/about' },
  'contact/index.html': { path: '/contact', canonical: 'https://trysports.in/contact' },
}

describe.runIf(distExists)('build output', () => {
  it('emits a real HTML file for every route', async () => {
    for (const page of [...Object.keys(PAGES), '404.html', 'sitemap.xml']) {
      await expect(read(page)).resolves.toBeTruthy()
    }
  })

  it('ships prerendered copy, not an empty shell', async () => {
    const html = await read('index.html')
    expect(html).toContain('Cricket')
    expect(html).toContain('Football')
    expect(html.length).toBeGreaterThan(20_000)
  })

  it('gives each page its own title, description, canonical and og:title', async () => {
    for (const [file, { path, canonical }] of Object.entries(PAGES)) {
      const html = await read(file)
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      // react-helmet adds a data-rh attribute to every tag it renders.
      expect(html).toMatch(new RegExp(`<title[^>]*>${esc(seo[path].title)}</title>`))
      expect(html).toMatch(new RegExp(`<link[^>]*rel="canonical" href="${canonical}"`))
      expect(html).toContain('property="og:title"')
      expect(html).toContain('name="description"')
    }
  })

  it('puts the Organization JSON-LD on the home page only, once', async () => {
    const home = await read('index.html')
    expect(home.match(/application\/ld\+json/g)).toHaveLength(1)
    expect(home).toContain('"@type":"Organization"')
    expect(await read('about/index.html')).not.toContain('application/ld+json')
  })

  it('falls back to visible content if the JS bundle never loads', async () => {
    const html = await read('index.html')
    expect(html).toContain('__ready')
    expect(html).toMatch(/setTimeout/)
    const bundle = html.match(/\/assets\/app-[^"]+\.js/)[0]
    expect(await read(bundle.slice(1))).toContain('__ready')
  })

  it('serves the custom 404 page', async () => {
    expect(await read('404.html')).toContain('This page could not be found')
  })

  it('lists exactly the three real pages in the sitemap', async () => {
    const xml = await read('sitemap.xml')
    expect(xml.match(/<loc>/g)).toHaveLength(3)
    expect(xml).toContain('<loc>https://trysports.in/</loc>')
  })

  it('has <meta charset> as the first element in <head>', async () => {
    for (const file of Object.keys(PAGES)) {
      expect(await read(file)).toMatch(/<head><meta charset="UTF-8">/i)
    }
  })
})
