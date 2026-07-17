const SITE_URL = 'https://yamitzky.dev'

export type SitemapEntry = {
  path: string
  alternates?: { hrefLang: string; path: string }[]
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function buildSitemapXml(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const loc = escapeXml(`${SITE_URL}${entry.path}`)
      const alternates = (entry.alternates ?? [])
        .map(
          (alt) =>
            `\n    <xhtml:link rel="alternate" hreflang="${alt.hrefLang}" href="${escapeXml(
              `${SITE_URL}${alt.path}`
            )}"/>`
        )
        .join('')
      return `  <url>\n    <loc>${loc}</loc>${alternates}\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`
}
