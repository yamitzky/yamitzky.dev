import { createFileRoute } from '@tanstack/react-router'
import { useCallback, useEffect, useState } from 'react'
import {
  enCapabilities,
  enEducation,
  enExperience,
  enResumeContact,
  enResumeSummary,
} from '@/data/en/resume'
import type { EncryptedProjects } from '@/data/resume'
import { unlockResumeEn } from '@/functions/resume-en'
import { alternateLinks, seo } from '@/lib/seo'

export const Route = createFileRoute('/en/resume')({
  head: () => ({
    meta: seo({
      title: 'Resume — Mitsuki Ogasahara',
      description:
        'Resume of Mitsuki Ogasahara (yamitzky), CTO at JX PRESS Corporation.',
      path: '/en/resume',
      lang: 'en',
    }),
    links: alternateLinks('/resume', '/en/resume'),
  }),
  component: EnResume,
})

function EnResume() {
  const [projects, setProjects] = useState<EncryptedProjects | null>(null)
  const [loading, setLoading] = useState(true)
  const [tokenExpiry, setTokenExpiry] = useState<Date | null>(null)
  const [tokenInput, setTokenInput] = useState('')
  const [unlockError, setUnlockError] = useState<string | null>(null)
  const [unlocking, setUnlocking] = useState(false)

  const tryUnlock = useCallback(async (token: string) => {
    try {
      const result = await unlockResumeEn({ data: { token } })
      setProjects(result.data)
      setTokenExpiry(new Date(result.exp * 1000))
      return { success: true, error: null }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Unable to unlock resume'
      if (message.includes('Invalid or expired')) {
        return { success: false, error: 'Token is invalid or expired.' }
      }
      return { success: false, error: message }
    }
  }, [])

  useEffect(() => {
    const loadData = async () => {
      const hash = window.location.hash
      const token = new URLSearchParams(hash.slice(1)).get('token')

      if (token) {
        await tryUnlock(token)
      }
      setLoading(false)
    }
    loadData()
  }, [tryUnlock])

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!tokenInput.trim()) return

    setUnlocking(true)
    setUnlockError(null)

    const result = await tryUnlock(tokenInput.trim())
    if (!result.success) {
      setUnlockError(result.error)
    }
    setUnlocking(false)
  }

  const handlePrint = () => {
    const originalTitle = document.title
    document.title = 'Resume_Mitsuki_Ogasahara'

    window.print()

    setTimeout(() => {
      document.title = originalTitle
    }, 100)
  }

  if (loading) {
    return (
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-16">
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-[var(--text-muted)]">Loading...</div>
        </div>
      </main>
    )
  }

  return (
    <main className="resume-page max-w-3xl mx-auto px-6 pt-28 pb-16">
      {tokenExpiry && (
        <div className="print:hidden mb-6 px-4 py-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center gap-3">
          <svg
            className="w-5 h-5 text-amber-500 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-sm text-amber-500">
            Private access expires {tokenExpiry.toLocaleString()}.
          </p>
        </div>
      )}
      <div className="print:hidden flex justify-end mb-4">
        <button
          type="button"
          onClick={handlePrint}
          className="px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-[var(--bg-elevated)]"
        >
          Print / Save as PDF
        </button>
      </div>
      <header className="resume-header mb-12">
        <h1 className="text-3xl font-bold print:text-2xl">
          {enResumeContact.name}
        </h1>
        <p className="text-lg text-[var(--text-secondary)] mt-1 mb-4 print:text-sm">
          {enResumeContact.title}
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          {enResumeContact.github} · {enResumeContact.x} · {enResumeContact.web}
        </p>
      </header>

      <section className="resume-section mb-12">
        <h2 className="resume-section-title text-sm font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">
          Summary
        </h2>
        <p className="text-[var(--text-secondary)] leading-relaxed print:text-sm">
          {enResumeSummary}
        </p>
      </section>

      <section className="resume-section mb-12">
        <h2 className="resume-section-title text-sm font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-8">
          Experience
        </h2>
        <div className="space-y-10">
          {enExperience.map((exp) => (
            <div key={exp.company}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-1">
                <h3 className="text-xl font-semibold text-[var(--accent)] print:text-black">
                  {exp.company}
                </h3>
                <span className="text-sm text-[var(--text-muted)]">
                  {exp.period}
                </span>
              </div>
              {exp.note && (
                <p className="text-sm text-[var(--text-muted)] mb-3 leading-relaxed">
                  {exp.note}
                </p>
              )}
              <ul className="space-y-2">
                {exp.bullets.map((b) => (
                  <li
                    key={b}
                    className="text-sm text-[var(--text-secondary)] flex items-start gap-2 print:text-xs"
                  >
                    <span className="text-[var(--text-muted)] shrink-0">-</span>
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section mb-12">
        <h2 className="resume-section-title text-sm font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-6">
          What I can do
        </h2>
        <div className="space-y-6">
          {enCapabilities.map((cap) => (
            <div key={cap.title}>
              <h3 className="font-medium text-[var(--accent)] mb-2 print:text-black">
                {cap.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed print:text-xs">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h2 className="resume-section-title text-sm font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-6">
          Education
        </h2>
        {enEducation.map((edu) => (
          <div key={edu.school}>
            <h3 className="font-medium print:text-sm">{edu.school}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{edu.degree}</p>
            <p className="text-sm text-[var(--text-muted)]">{edu.period}</p>
          </div>
        ))}
      </section>

      <section className="resume-section mt-12">
        <h2 className="resume-section-title text-sm font-mono font-medium text-[var(--text-muted)] uppercase tracking-wider mb-6">
          Selected projects (detailed)
        </h2>
        {projects ? (
          <div className="space-y-10">
            {Object.entries(projects).map(([company, companyProjects]) => (
              <div key={company}>
                <h3 className="text-xl font-semibold text-[var(--accent)] mb-5 print:text-black">
                  {company}
                </h3>
                <div className="space-y-6">
                  {companyProjects.map((project) => (
                    <div
                      key={project.title}
                      className="project-block pb-6 border-b border-[var(--border)] last:border-b-0 last:pb-0 print:border-gray-200"
                    >
                      <h4 className="font-medium mb-2">{project.title}</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="text-sm text-[var(--text-secondary)] flex items-start gap-2 print:text-xs"
                          >
                            <span className="text-[var(--text-muted)] shrink-0">
                              -
                            </span>
                            <span className="leading-relaxed">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {project.description && (
                        <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed print:text-xs">
                          {project.description}
                        </p>
                      )}
                      {project.technologies && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {project.technologies.map((technology) => (
                            <span key={technology} className="tag font-mono">
                              {technology}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <form
            onSubmit={handleUnlock}
            className="print:hidden glass-card p-6 max-w-xl"
          >
            <h3 className="font-medium mb-2">This section is private</h3>
            <p className="text-sm text-[var(--text-muted)] mb-4">
              Enter a valid access token to view detailed project information.
            </p>
            <label className="block text-sm text-[var(--text-secondary)] mb-2">
              Enter access token
              <input
                type="text"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                className="mt-2 w-full px-3 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)]"
              />
            </label>
            {unlockError && (
              <p className="text-xs text-red-500 mt-2">{unlockError}</p>
            )}
            <button
              type="submit"
              disabled={unlocking}
              className="mt-4 px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium disabled:opacity-50"
            >
              {unlocking ? 'Checking…' : 'Unlock'}
            </button>
          </form>
        )}
      </section>
    </main>
  )
}
