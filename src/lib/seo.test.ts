import { describe, expect, it } from 'vitest'
import { alternateLinks, personJsonLd, seo } from './seo'

describe('seo', () => {
  it('builds title, description, and absolute og/twitter tags', () => {
    const tags = seo({
      title: 'Mitsuki Ogasahara',
      description: 'CTO who works on management problems with technology.',
      path: '/en',
    })
    expect(tags).toContainEqual({ title: 'Mitsuki Ogasahara' })
    expect(tags).toContainEqual({
      name: 'description',
      content: 'CTO who works on management problems with technology.',
    })
    expect(tags).toContainEqual({
      property: 'og:url',
      content: 'https://yamitzky.dev/en',
    })
    expect(tags).toContainEqual({
      property: 'og:image',
      content: 'https://yamitzky.dev/ogasahara.png',
    })
    expect(tags).toContainEqual({
      name: 'twitter:card',
      content: 'summary_large_image',
    })
  })
  it('honors a per-page image override', () => {
    const tags = seo({
      title: 't',
      description: 'd',
      path: '/en/blog/x',
      image: 'https://yamitzky.dev/custom.png',
    })
    expect(tags).toContainEqual({
      property: 'og:image',
      content: 'https://yamitzky.dev/custom.png',
    })
  })
})

describe('alternateLinks', () => {
  it('emits ja, en, and x-default alternates', () => {
    const links = alternateLinks('/blog', '/en/blog')
    expect(links).toContainEqual({
      rel: 'alternate',
      hrefLang: 'ja',
      href: 'https://yamitzky.dev/blog',
    })
    expect(links).toContainEqual({
      rel: 'alternate',
      hrefLang: 'en',
      href: 'https://yamitzky.dev/en/blog',
    })
    expect(links).toContainEqual({
      rel: 'alternate',
      hrefLang: 'x-default',
      href: 'https://yamitzky.dev/blog',
    })
  })
})

describe('personJsonLd', () => {
  it('produces valid Person JSON-LD for en', () => {
    const script = personJsonLd('en')
    expect(script.type).toBe('application/ld+json')
    const data = JSON.parse(script.children)
    expect(data['@type']).toBe('Person')
    expect(data.name).toBe('Mitsuki Ogasahara')
    expect(data.sameAs).toContain('https://github.com/yamitzky')
  })
})
