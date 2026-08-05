import { createFileRoute } from '@tanstack/react-router'
import { translatedSlugs } from '@/functions/translated-posts'
import { buildSitemapXml, type SitemapEntry } from '@/lib/sitemap'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          {
            path: '/',
            alternates: [
              { hrefLang: 'ja', path: '/' },
              { hrefLang: 'en', path: '/en' },
            ],
          },
          {
            path: '/blog',
            alternates: [
              { hrefLang: 'ja', path: '/blog' },
              { hrefLang: 'en', path: '/en/blog' },
            ],
          },
          {
            path: '/resume',
            alternates: [
              { hrefLang: 'ja', path: '/resume' },
              { hrefLang: 'en', path: '/en/resume' },
            ],
          },
          {
            path: '/en',
            alternates: [
              { hrefLang: 'ja', path: '/' },
              { hrefLang: 'en', path: '/en' },
            ],
          },
          {
            path: '/en/blog',
            alternates: [
              { hrefLang: 'ja', path: '/blog' },
              { hrefLang: 'en', path: '/en/blog' },
            ],
          },
          {
            path: '/en/resume',
            alternates: [
              { hrefLang: 'ja', path: '/resume' },
              { hrefLang: 'en', path: '/en/resume' },
            ],
          },
        ]

        const slugs = await translatedSlugs()
        for (const slug of slugs) {
          entries.push({ path: `/en/blog/${slug}` })
        }

        return new Response(buildSitemapXml(entries), {
          headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        })
      },
    },
  },
})
