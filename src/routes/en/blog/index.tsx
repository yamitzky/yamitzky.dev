import { createFileRoute } from '@tanstack/react-router'
import { BlogEn } from '@/components/en/BlogEn'
import { listTranslatedPosts } from '@/functions/translated-posts'
import { alternateLinks, seo } from '@/lib/seo'
import { getArticles } from '@/server/rss'

export const Route = createFileRoute('/en/blog/')({
  loader: async () => {
    const [translated, japanese] = await Promise.all([
      listTranslatedPosts(),
      getArticles(),
    ])
    return { translated, japanese }
  },
  head: () => ({
    meta: seo({
      title: 'Blog — Mitsuki Ogasahara',
      description:
        'Most of my writing is in Japanese. Selected posts are translated into English here.',
      path: '/en/blog',
      lang: 'en',
    }),
    links: alternateLinks('/blog', '/en/blog'),
  }),
  component: EnBlog,
})

function EnBlog() {
  const { translated, japanese } = Route.useLoaderData()
  return (
    <main className="max-w-6xl mx-auto px-6 pt-28 pb-16">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
          Blog
        </h1>
        <p className="text-[var(--text-secondary)] max-w-2xl">
          Most of my writing is in Japanese. Selected posts are translated
          below.
        </p>
      </div>
      <BlogEn translated={translated} japanese={japanese} />
    </main>
  )
}
