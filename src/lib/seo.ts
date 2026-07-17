const SITE_URL = 'https://yamitzky.dev'
const DEFAULT_IMAGE = `${SITE_URL}/ogasahara.png`

export type SeoOptions = {
  title: string
  description: string
  path: string
  image?: string
  lang?: 'ja' | 'en'
}

export function seo(options: SeoOptions): Array<Record<string, string>> {
  const { title, description, path, lang = 'ja' } = options
  const url = `${SITE_URL}${path}`
  const image = options.image ?? DEFAULT_IMAGE
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:locale', content: lang === 'en' ? 'en_US' : 'ja_JP' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ]
}

export function alternateLinks(
  jaPath: string,
  enPath: string
): Array<{ rel: string; hrefLang: string; href: string }> {
  return [
    { rel: 'alternate', hrefLang: 'ja', href: `${SITE_URL}${jaPath}` },
    { rel: 'alternate', hrefLang: 'en', href: `${SITE_URL}${enPath}` },
    { rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}${jaPath}` },
  ]
}

export function personJsonLd(lang: 'ja' | 'en'): {
  type: string
  children: string
} {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: lang === 'en' ? 'Mitsuki Ogasahara' : '小笠原みつき',
    alternateName: lang === 'en' ? '小笠原みつき' : 'Mitsuki Ogasahara',
    url: lang === 'en' ? `${SITE_URL}/en` : SITE_URL,
    image: DEFAULT_IMAGE,
    jobTitle: lang === 'en' ? 'CTO (Executive Officer)' : '執行役員CTO',
    worksFor: { '@type': 'Organization', name: 'JX PRESS Corporation' },
    sameAs: ['https://github.com/yamitzky', 'https://twitter.com/yamitzky'],
  }
  return { type: 'application/ld+json', children: JSON.stringify(data) }
}
