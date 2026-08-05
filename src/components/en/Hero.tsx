import { enProfile, heroStats } from '@/data/en/profile'

export function Hero() {
  return (
    <section className="mb-24">
      <p className="floating-label mb-4">{enProfile.tagline}</p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
        {enProfile.name}
      </h1>
      <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-10">
        {enProfile.intro}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {heroStats.map((stat) => (
          <div key={stat.label} className="glass-card p-5">
            <div className="text-3xl font-bold text-[var(--accent)] mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
