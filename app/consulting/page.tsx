import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { ConsultingHero } from '@/components/consulting/consulting-hero'
import { Offers } from '@/components/consulting/offers'
import { ConsultingServices } from '@/components/consulting/consulting-services'
import { EngagementModel } from '@/components/consulting/engagement-model'
import { TransformationFramework } from '@/components/consulting/transformation-framework'

export const metadata = {
  title: 'LLM Evaluation & Reliability Consulting | Fixed-Price Engagements',
  description:
    'Fixed-price LLM evaluation and reliability engagements — readiness audits from $8k, evaluation framework sprints, and reliability retainers. Published prices, defined scope.',
  keywords: [
    'LLM Evaluation Consulting',
    'AI Reliability Consulting',
    'LLM-as-a-Judge Implementation',
    'GenAI Evaluation Framework',
    'LLM Observability Consulting',
    'RAG Evaluation Consulting',
    'AI Governance Consulting',
    'LLMOps Consulting',
    'GenAI Architecture Consulting',
  ],
  openGraph: {
    title: 'LLM Evaluation & Reliability Consulting | Fixed-Price Engagements',
    description:
      'Readiness audits from $8k, framework sprints, and reliability retainers. Published prices, defined scope, no hourly billing.',
    url: 'https://mananjindal.com/consulting',
  },
}

// Offers sits directly under the hero: a visitor should be able to self-qualify
// on price and scope before reading anything else.
export default function ConsultingPage() {
  return (
    <main>
      <Nav />
      <ConsultingHero />
      <Offers />
      <ConsultingServices />
      <EngagementModel />
      <TransformationFramework />
      <Footer />
    </main>
  )
}
