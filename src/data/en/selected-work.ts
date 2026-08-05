export type SelectedWorkItem = {
  title: string
  description: string
  url?: string // 公開リンクが実在するものだけ。ダミーURLや一覧ページへのリンクは入れない
  tech: string
}

export const selectedWork: SelectedWorkItem[] = [
  {
    title: 'freee CLI + Agent Skill',
    description:
      'A command-line client and Claude Code Agent Skill for the freee accounting API, built to replace an MCP server. Exposing a whole API as tools wastes context on every call, so the CLI fetches specs on demand (ls / --help / --spec) and uses permission wildcards (auto-allow reads, confirm writes). Measured token use dropped about 75% against the baseline. OAuth2 + PKCE; credentials in the OS keychain.',
    url: 'https://github.com/yamitzky/freee-cli',
    tech: 'TypeScript, Bun',
  },
  {
    title: 'sladm — Slack admin CLI',
    description:
      "A CLI for Slack's admin.* APIs, which had no real command-line tooling. 130 commands across 10 API groups, including SCIM-based offboarding (disabling accounts of people who leave). Doubles as a Claude Code Agent Skill so an agent can run org administration.",
    url: 'https://github.com/yamitzky/slack-admin-cli',
    tech: 'TypeScript',
  },
  {
    title: 'Real-time risk-detection pipeline',
    description:
      'The collection → evaluation → delivery pipeline behind FASTALERT. Loosely-coupled services scrape and score incoming reports, filter and classify them, and deliver earthquake and transit alerts automatically. Designed to be fast and durable with a small team; it has run for about ten years and I still modernize it (Python→Go, Cloud Run, Pub/Sub).',
    tech: 'Go, Python, GCP',
  },
  {
    title: 'Self-built Japanese geolocation engine',
    description:
      'Estimating where an event happened from Japanese text, without external geocoding APIs — they mishandle station names, broad place names, and false positives, at the wrong price and granularity. A hand-built dictionary of stations, interchanges, schools, and landmarks plus a scoring model; later reimplemented in Go with an embedded KV store chosen by benchmark.',
    tech: 'Python, Go',
  },
  {
    title: 'xlrd-go',
    description:
      'Ported the ~10k-line Python xlrd library to pure Go in a day, largely LLM-assisted. I say up front that my Go is weak, and finished it anyway — a concrete test of how far AI-assisted porting goes on a real library.',
    url: 'https://github.com/yamitzky/xlrd-go',
    tech: 'Go',
  },
  {
    title: 'serverless-headless-cms',
    description:
      'A headless CMS built by decomposing the problem — GUI, DB, auth, webhooks, API — and mapping everything but the GUI onto managed services (Firestore, Firebase Auth, GitHub Actions). One env var configures behaviour; deploy to your own Firebase with one command. Used in production at two companies.',
    url: 'https://github.com/yamitzky/serverless-headless-cms',
    tech: 'TypeScript, MIT',
  },
]
