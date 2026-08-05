export type EnCareerItem = {
  period: string
  org: string
  role: string
  note?: string
}

export const enCareer: EnCareerItem[] = [
  {
    period: '2010–2014',
    org: 'Waseda University',
    role: 'B.Eng., Electrical Engineering and Bioscience',
  },
  {
    period: '2014–2015',
    org: 'CyberAgent (CyberZ)',
    role: 'Engineer',
    note: 'Machine-learning ad-tech: probabilistic ad attribution, recommendation, a Scala ad-ops tool (3-person team lead).',
  },
  {
    period: '2016–present',
    org: 'JX PRESS Corporation',
    role: 'Engineer → VPoE → Board Director & CDO → CTO (Executive Officer)',
    note: 'News-tech startup behind NewsDigest and FASTALERT. Also runs corporate IT solo.',
  },
]
