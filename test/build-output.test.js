import { describe, it, expect } from 'vitest'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'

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

describe.runIf(distExists)('build output', () => {
  it('emits a real HTML file for every route', async () => {
    for (const page of [
      'index.html',
      'about/index.html',
      'contact/index.html',
      '404.html',
      'sitemap.xml',
    ]) {
      await expect(read(page)).resolves.toBeTruthy()
    }
  })
})
