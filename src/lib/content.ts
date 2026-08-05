import matter from 'gray-matter'

export type TranslatedPost = {
  slug: string
  title: string
  description: string
  publishedAt: string
  translatedAt: string
  originalUrl: string
  originalSource: string
  content: string
}

export type TranslatedPostMeta = Omit<TranslatedPost, 'content'>

export function parsePost(raw: string): TranslatedPost {
  const { data, content } = matter(raw)
  return {
    slug: String(data.slug),
    title: String(data.title),
    description: String(data.description),
    publishedAt: String(data.publishedAt),
    translatedAt: String(data.translatedAt),
    originalUrl: String(data.originalUrl),
    originalSource: String(data.originalSource),
    content,
  }
}

export function sortByPublishedDesc(posts: TranslatedPost[]): TranslatedPost[] {
  return [...posts].sort((a, b) =>
    a.publishedAt > b.publishedAt ? -1 : a.publishedAt < b.publishedAt ? 1 : 0
  )
}

const files = import.meta.glob('../content/en/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export function getTranslatedPosts(): TranslatedPost[] {
  return sortByPublishedDesc(Object.values(files).map(parsePost))
}

export function getTranslatedPost(slug: string): TranslatedPost | undefined {
  return getTranslatedPosts().find((p) => p.slug === slug)
}
