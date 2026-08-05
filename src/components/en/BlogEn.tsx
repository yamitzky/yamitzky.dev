import type { TranslatedPostMeta } from '@/lib/content'
import type { Article } from '@/types'

const platformLabels: Record<Article['platform'], string> = {
  yamitzky: 'Blog',
  jxpress: 'JX Press Tech Blog',
  qiita: 'Qiita',
  note: 'note',
  zenn: 'Zenn',
  'findy-tools': 'findy',
  'cyberz-dev': 'CyberZ',
}

type Props = {
  translated: TranslatedPostMeta[]
  japanese: Article[]
}

export function BlogEn({ translated, japanese }: Props) {
  return (
    <div className="space-y-16">
      {translated.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold tracking-tight mb-6">
            In English
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {translated.map((post) => (
              <a
                key={post.slug}
                href={`/en/blog/${post.slug}`}
                className="group glass-card p-5 flex flex-col"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="tag font-mono">English</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {post.publishedAt.slice(0, 10)}
                  </span>
                </div>
                <h3 className="font-medium leading-snug group-hover:text-[var(--accent)] transition-colors line-clamp-2 flex-1">
                  {post.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-semibold tracking-tight mb-2">
          In Japanese
        </h2>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          {japanese.length} posts
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {japanese.map((article) => (
            <a
              key={article.link}
              href={article.link}
              target="_blank"
              rel="noreferrer"
              className="group glass-card p-5 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="tag font-mono">
                  {platformLabels[article.platform]}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Japanese
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {article.published.slice(0, 10)}
                </span>
              </div>
              <h3 className="font-medium leading-snug group-hover:text-[var(--accent)] transition-colors line-clamp-2 flex-1">
                {article.title}
              </h3>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
