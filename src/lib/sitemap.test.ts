import { describe, expect, it } from 'vitest'
import { buildSitemapXml } from './sitemap'

describe('buildSitemapXml', () => {
  it('wraps entries in a urlset with absolute locs', () => {
    const xml = buildSitemapXml([{ path: '/' }, { path: '/en' }])
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(xml).toContain(
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
    )
    expect(xml).toContain('<loc>https://yamitzky.dev/</loc>')
    expect(xml).toContain('<loc>https://yamitzky.dev/en</loc>')
  })
  it('emits xhtml alternate links when provided', () => {
    const xml = buildSitemapXml([
      {
        path: '/blog',
        alternates: [
          { hrefLang: 'ja', path: '/blog' },
          { hrefLang: 'en', path: '/en/blog' },
        ],
      },
    ])
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="en" href="https://yamitzky.dev/en/blog"/>'
    )
  })
  it('escapes ampersands in paths', () => {
    const xml = buildSitemapXml([{ path: '/blog?a=1&b=2' }])
    expect(xml).toContain('a=1&amp;b=2')
  })
})
