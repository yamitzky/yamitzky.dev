import { enCareer } from '@/data/en/career'

export function CareerEn() {
  const items = [...enCareer].reverse()
  return (
    <section id="career" className="mb-24">
      <h2 className="text-2xl font-semibold tracking-tight mb-8">Career</h2>
      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.org}
            className="flex flex-col sm:flex-row sm:gap-6 border-b border-[var(--border)] pb-6 last:border-b-0"
          >
            <span className="text-sm text-[var(--text-muted)] font-mono shrink-0 sm:w-32">
              {item.period}
            </span>
            <div>
              <h3 className="font-semibold">{item.org}</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {item.role}
              </p>
              {item.note && (
                <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                  {item.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
