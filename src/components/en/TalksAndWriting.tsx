const featured = [
  {
    label: 'PyCon JP 2020 — Best Speaker Award',
    url: 'https://pycon.jp/2020/timetable/?id=203955',
  },
  {
    label: 'My Successor Is AI (2026)',
    url: 'https://findy-tools.connpass.com/event/394417/',
  },
  {
    label: 'Managing tech debt through cost data — CAFE TECH 2024',
    url: 'https://speakerdeck.com/yamitzky/accounting-for-technical-debt-through-cost-management',
  },
]

export function TalksAndWriting() {
  return (
    <section id="talks" className="mb-24">
      <h2 className="text-2xl font-semibold tracking-tight mb-4">
        Talks &amp; Writing
      </h2>
      <p className="text-[var(--text-secondary)] leading-relaxed mb-6 max-w-2xl">
        PyCon JP, Developers Summit, and others — 12 talks and 80+ technical
        articles, mostly in Japanese. Selected posts are available in English.
      </p>
      <ul className="space-y-2 mb-6">
        {featured.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[var(--text-secondary)] link-hover"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="/en/blog"
        className="text-sm text-[var(--accent)] link-hover font-medium"
      >
        Read the blog →
      </a>
    </section>
  )
}
