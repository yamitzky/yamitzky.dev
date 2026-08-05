export type EnProfile = {
  name: string
  tagline: string
  intro: string
}

export type HeroStat = {
  value: string
  label: string
}

export const enProfile: EnProfile = {
  name: 'Mitsuki Ogasahara',
  tagline: 'CTO who works on management problems with technology',
  intro:
    "I'm a hands-on CTO at JX PRESS, a Japanese news-tech company. I translate technical decisions — tech debt, infrastructure, AI adoption — into cost and business terms an executive team can act on, and I still write production code.",
}

export const heroStats: HeroStat[] = [
  { value: 'CTO', label: 'Executive Officer since 2022' },
  { value: '80+', label: 'technical articles, 12 talks' },
  { value: '10 yrs', label: 'real-time news pipeline in production' },
]
