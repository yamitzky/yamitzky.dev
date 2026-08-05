import { selectedWork } from '@/data/en/selected-work'

export function SelectedWork() {
  return (
    <section id="selected-work" className="mb-24">
      <h2 className="text-2xl font-semibold tracking-tight mb-8">
        Selected Work
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {selectedWork.map((item) => {
          const body = (
            <>
              <h3 className="font-semibold mb-2 group-hover:text-[var(--accent)] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-1">
                {item.description}
              </p>
              <p className="mt-4 text-xs text-[var(--text-muted)] font-mono">
                {item.tech}
              </p>
            </>
          )
          return item.url ? (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group glass-card p-6 flex flex-col"
            >
              {body}
            </a>
          ) : (
            <div
              key={item.title}
              className="group glass-card p-6 flex flex-col"
            >
              {body}
            </div>
          )
        })}
      </div>
    </section>
  )
}
