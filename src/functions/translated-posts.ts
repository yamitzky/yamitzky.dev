import { createServerFn } from '@tanstack/react-start'
import {
  getTranslatedPost,
  getTranslatedPosts,
  type TranslatedPost,
  type TranslatedPostMeta,
} from '@/lib/content'

export const listTranslatedPosts = createServerFn({ method: 'GET' }).handler(
  async (): Promise<TranslatedPostMeta[]> => {
    return getTranslatedPosts().map(({ content: _content, ...meta }) => meta)
  }
)

export const getTranslatedPostBySlug = createServerFn({ method: 'GET' })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }): Promise<TranslatedPost | null> => {
    return getTranslatedPost(data.slug) ?? null
  })

export const translatedSlugs = createServerFn({ method: 'GET' }).handler(
  async (): Promise<string[]> => {
    return getTranslatedPosts().map((p) => p.slug)
  }
)
