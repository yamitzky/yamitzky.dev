import { createFileRoute } from '@tanstack/react-router'
import { CareerEn } from '@/components/en/CareerEn'
import { CaseStudies } from '@/components/en/CaseStudies'
import { ContactEn } from '@/components/en/ContactEn'
import { Hero } from '@/components/en/Hero'
import { SelectedWork } from '@/components/en/SelectedWork'
import { TalksAndWriting } from '@/components/en/TalksAndWriting'
import { alternateLinks, personJsonLd, seo } from '@/lib/seo'

export const Route = createFileRoute('/en/')({
  head: () => ({
    meta: seo({
      title: 'Mitsuki Ogasahara — CTO',
      description:
        'CTO who works on management problems with technology. Case studies, selected work, and English-translated writing.',
      path: '/en',
      lang: 'en',
    }),
    links: alternateLinks('/', '/en'),
    scripts: [personJsonLd('en')],
  }),
  component: EnHome,
})

function EnHome() {
  return (
    <main className="max-w-4xl mx-auto px-6 pt-28 pb-16">
      <Hero />
      <CaseStudies />
      <SelectedWork />
      <TalksAndWriting />
      <CareerEn />
      <ContactEn />
    </main>
  )
}
