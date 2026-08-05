import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { OriginalNote } from '@/components/en/OriginalNote'
import { getTranslatedPostBySlug } from '@/functions/translated-posts'
import { alternateLinks, seo } from '@/lib/seo'

export const Route = createFileRoute('/en/blog/$slug')({
  loader: async ({ params }) => {
    const post = await getTranslatedPostBySlug({ data: { slug: params.slug } })
    if (!post) throw notFound()
    return { post }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const { post } = loaderData
    return {
      meta: seo({
        title: `${post.title} — Mitsuki Ogasahara`,
        description: post.description,
        path: `/en/blog/${post.slug}`,
        lang: 'en',
      }),
      links: alternateLinks('/blog', `/en/blog/${post.slug}`),
    }
  },
  component: TranslatedArticle,
})

function TranslatedArticle() {
  const { post } = Route.useLoaderData()
  return (
    <main className="max-w-3xl mx-auto px-6 pt-28 pb-16">
      <Link
        to="/en/blog"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-8"
      >
        <span>←</span> Blog
      </Link>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
        {post.title}
      </h1>
      <p className="text-sm text-[var(--text-muted)] mb-8">
        {post.publishedAt.slice(0, 10)}
      </p>
      <OriginalNote
        originalSource={post.originalSource}
        originalUrl={post.originalUrl}
      />
      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      </article>
    </main>
  )
}
