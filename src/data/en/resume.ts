export type EnResumeCompany = {
  company: string
  period: string
  note?: string
  bullets: string[]
}

export type EnCapability = {
  title: string
  description: string
}

export const enResumeContact = {
  name: 'Mitsuki Ogasahara',
  title: 'CTO (Executive Officer), JX PRESS Corporation — Tokyo, Japan',
  github: 'github.com/yamitzky',
  x: '@yamitzky',
  web: 'yamitzky.dev',
}

export const enResumeSummary =
  'Hands-on CTO at JX PRESS, a Japanese news-tech company (breaking-news app NewsDigest, AI risk-detection SaaS FASTALERT). I work across frontend, backend, data, and AI agents, and my consistent approach is to translate technical decisions — tech debt, infrastructure, AI adoption — into cost and business terms that management can act on. I still write production code (ISUCON finalist).'

export const enExperience: EnResumeCompany[] = [
  {
    company: 'JX PRESS Corporation — Tokyo',
    period: 'Jan 2016 – present',
    note: 'News-tech startup behind NewsDigest and FASTALERT. Engineer → VPoE → Board Director & CDO → CTO (Executive Officer, since Oct 2022). Also runs corporate IT solo.',
    bullets: [
      'Widened a narrow “reduce server costs” brief into the whole cost structure — cloud, business SaaS, and licenses, including areas outside my reporting line. Built multi-cloud cost visibility in BigQuery, tracked cost as a daily KPI, and cut IT fixed costs significantly in six months while USD/JPY moved from 103 to 160.',
      'Reduced monitoring costs (Datadog + CloudWatch + Cloud Monitoring), mostly by deciding what not to monitor.',
      'Handing my own corporate-IT work to AI agents: permission requests are self-service via a plain-language GitHub Issue → Claude Code (GitHub Actions) generates Terraform, runs plan, opens a PR, with Gemini cross-checking intent. ~200 auto-generated PRs in ~6 months at roughly ¥500/month.',
    ],
  },
  {
    company: 'CyberAgent, Inc. (CyberZ) — Tokyo',
    period: 'Apr 2014 – Dec 2015',
    bullets: [
      'Built probabilistic mobile-ad attribution using device fingerprinting and machine learning.',
      'Built an app-recommendation engine (collaborative filtering) and led a 3-person team building an ad-operations tool in Scala.',
    ],
  },
]

export const enCapabilities: EnCapability[] = [
  {
    title: 'Turning technical decisions into business decisions',
    description:
      'I break IT cost down to the product-feature level in BigQuery and drive refactor / retire / keep decisions on a cost axis the executive team can act on, across cloud infrastructure and business SaaS.',
  },
  {
    title: 'Full-stack engineering',
    description:
      'Backend (Go, Python, GraphQL, TypeScript), frontend (React, Next.js), infrastructure (Terraform, Cloud Run, observability), data (BigQuery, Airflow), and LLM agents.',
  },
  {
    title: 'AI-agent operations',
    description:
      'Moving real operational work — permission requests, corporate IT — onto AI agents with human review and safety layers, as durable infrastructure rather than one-off scripts.',
  },
  {
    title: 'Engineering organization design',
    description:
      'Hiring, evaluation, and 1on1 systems aimed at reducing mismatch and improving retention on a small, high-density team.',
  },
]

export const enEducation = [
  {
    school: 'Waseda University',
    degree: 'B.Eng. in Electrical Engineering and Bioscience',
    period: '2010 – 2014',
  },
]
