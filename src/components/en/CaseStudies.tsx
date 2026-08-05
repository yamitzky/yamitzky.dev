import { caseStudies } from '@/data/en/case-studies'

export function CaseStudies() {
  return (
    <section id="case-studies" className="mb-24">
      <h2 className="text-2xl font-semibold tracking-tight mb-8">
        Case Studies
      </h2>
      <div className="space-y-10">
        {caseStudies.map((cs) => (
          <div key={cs.id} className="glass-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold mb-6">{cs.title}</h3>
            <div className="space-y-5">
              <div>
                <div className="floating-label mb-1">Situation</div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {cs.situation}
                </p>
              </div>
              <div>
                <div className="floating-label mb-1">Approach</div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {cs.approach}
                </p>
              </div>
              <div>
                <div className="floating-label mb-1">Outcome</div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {cs.outcome}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
