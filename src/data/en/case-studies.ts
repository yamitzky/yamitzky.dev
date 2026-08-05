export type CaseStudy = {
  id: string
  title: string
  situation: string
  approach: string
  outcome: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'cost-structure',
    title: 'Owning the whole cost structure, not just the servers',
    situation:
      'As part of the executive team I was handed a narrow brief — “can you reduce server costs?” — but the scope that actually mattered was the entire cost structure, not just infrastructure.',
    approach:
      'I widened the work to cover cloud, business SaaS, and software licenses, including areas outside my own reporting line. I built multi-cloud cost visibility in BigQuery, tracked cost as a daily KPI, and set explicit rules for what to work on: skip anything saving less than a set monthly threshold, or taking more than a month. Infrastructure and tech-debt decisions were framed in cost terms the executive team could act on.',
    outcome:
      'IT fixed costs came down significantly in six months — during a stretch when USD/JPY moved from 103 to 160, which by itself inflated our dollar-denominated costs by about 1.5x. Monitoring spend fell the most, mostly by deciding what not to monitor.',
  },
  {
    id: 'b2b-pivot',
    title: 'Turning a consumer news app into a durable B2B business',
    situation:
      'NewsDigest, our consumer breaking-news app, was the original product. Retention is structurally hard for consumer news apps.',
    approach:
      'The same real-time collection → evaluation → delivery pipeline behind the consumer app was turned toward a B2B product: FASTALERT, an AI risk-detection SaaS sold to broadcasters, newsrooms, and enterprises. I designed and ran the core of that pipeline as loosely-coupled services so the two products could share it, and kept modernizing it (Python→Go, Cloud Run, Pub/Sub) as the B2B side grew.',
    outcome:
      'FASTALERT is now used by broadcasters, newsrooms, and enterprises, running on infrastructure a small team can keep alive, and the pipeline has run for about ten years.',
  },
  {
    id: 'successor-is-ai',
    title: 'Handing my own corporate-IT job to AI agents',
    situation:
      'I run corporate IT solo, on top of the CTO role. Ahead of a long planned leave there was no one to hand it to, and hiring for a fixed window was impractical — so I tried to hand the work to AI agents instead, and used corporate IT as the testbed.',
    approach:
      "Infrastructure permission requests became self-service: anyone writes a plain-language GitHub Issue, and Claude Code (via GitHub Actions) reads our Terraform conventions, generates the code, runs plan, and opens a PR — with Gemini cross-checking the plan output against the issue's intent as a safety layer. It runs on Vertex AI plus Workload Identity Federation and a self-hosted Actions Runner Controller.",
    outcome:
      'About 200 auto-generated PRs in six months, at roughly ¥500/month with no fixed CI cost; in the last month nearly all of them came from people outside IT. I gave a public talk, “My Successor Is AI,” that is honest about where full hand-off still falls short.',
  },
]
