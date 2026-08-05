const COMPANY_BLOG_SOURCES = new Set(['JX Press Tech Blog'])

type Props = {
  originalSource: string
  originalUrl: string
}

export function OriginalNote({ originalSource, originalUrl }: Props) {
  const isCompanyBlog = COMPANY_BLOG_SOURCES.has(originalSource)
  return (
    <p className="text-sm text-[var(--text-muted)] border-l-2 border-[var(--border)] pl-4 mb-8">
      {isCompanyBlog ? (
        <>
          I originally wrote this article for {originalSource}. This is my
          English translation.{' '}
          <a
            href={originalUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] link-hover"
          >
            Read the original article
          </a>
          .
        </>
      ) : (
        <>
          Originally published in Japanese. Read the original article{' '}
          <a
            href={originalUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] link-hover"
          >
            here
          </a>
          .
        </>
      )}
    </p>
  )
}
