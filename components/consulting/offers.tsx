'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

// Published prices do two jobs: they filter out buyers who were never going to
// close, and they anchor the serious ones above hourly-rate thinking. Adjust the
// bands as engagements land — but keep numbers on the page.
const offers = [
  {
    name: 'LLM Eval Readiness Audit',
    tagline: 'Find out what will break before your users do.',
    price: '$8,000 – $12,000',
    meta: '2 weeks · fixed price',
    featured: true,
    badge: 'Most common starting point',
    forWho:
      'Teams with a GenAI feature in or near production that behaves unpredictably, and no systematic way to tell whether a change made it better or worse.',
    deliverables: [
      'Reliability gap analysis across your current pipeline',
      'Golden-dataset design sized to your actual traffic',
      'Prioritized guardrail backlog — schema validation, grounding, self-consistency',
      'Cost and latency baseline with the obvious savings identified',
      'Written eval readiness report plus a 90-minute walkthrough',
    ],
  },
  {
    name: 'Evaluation Framework Sprint',
    tagline: 'Ship the eval layer, wired into CI.',
    price: '$35,000 – $60,000',
    meta: '6–8 weeks · fixed scope',
    featured: false,
    forWho:
      'Teams that know they need evaluation infrastructure and want it built and handed over rather than researched.',
    deliverables: [
      'LLM-as-a-judge framework with versioned, context-matched rubrics',
      'Golden datasets built from your real data with human labelling workflow',
      'Shadow-eval regression gates running in your CI pipeline',
      'LLM observability — distributed tracing, token and cost telemetry',
      'Statistical reporting: agreement scores, confidence intervals, significance tests',
      'Team handover, documentation and runbooks',
    ],
  },
  {
    name: 'AI Reliability Retainer',
    tagline: 'Keep it reliable as models and prompts change.',
    price: '$8,000 – $15,000',
    meta: 'per month · 3-month minimum',
    featured: false,
    forWho:
      'Teams running GenAI in production who need evaluation maintained rather than rebuilt every quarter.',
    deliverables: [
      'Ongoing eval maintenance and regression triage',
      'Model-migration testing when providers ship new versions',
      'Continuous inference cost optimization',
      'Architecture and code review on AI surfaces',
      'Governance review — documentation and audit evidence',
      'Priority async access and a weekly working session',
    ],
  },
  {
    name: 'Team Training',
    tagline: 'Build the capability in-house.',
    price: '$3,000 – $6,000',
    meta: 'per day · remote or on-site',
    featured: false,
    forWho:
      'Engineering teams that want to own evaluation internally instead of depending on a consultant indefinitely.',
    deliverables: [
      'GenAI architecture and evaluation design',
      'RAG systems — retrieval quality and evaluation',
      'LLM orchestration and agentic workflows',
      'Reliability engineering: guardrails, judges, regression gates',
      'Hands-on labs using your own systems and data',
      'Rated 4.8+ by past enterprise participants',
    ],
  },
]

export function Offers() {
  return (
    <section className="py-24 lg:py-32 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-xs font-mono text-ai-blue tracking-widest uppercase mb-4">
            Engagements
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-balance mb-5">
            Fixed scope. <span className="gradient-text">Published prices.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I quote engagements, not hours. You know what it costs before we talk, and the scope is
            written down before we start. Most clients begin with the audit and decide from there.
          </p>
        </motion.div>

        {/* Offer grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-xl border p-7 lg:p-8 ${
                offer.featured
                  ? 'border-ai-blue/50 bg-ai-blue/[0.04]'
                  : 'border-border bg-secondary/20'
              }`}
            >
              {offer.badge && (
                <div className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-ai-blue text-white text-[11px] font-semibold tracking-wide">
                  {offer.badge}
                </div>
              )}

              <h3 className="text-xl font-bold tracking-tight mb-1.5">{offer.name}</h3>
              <p className="text-sm text-muted-foreground mb-5">{offer.tagline}</p>

              <div className="pb-5 mb-5 border-b border-border">
                <div className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
                  {offer.price}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{offer.meta}</div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                <span className="text-foreground font-medium">Who it&rsquo;s for: </span>
                {offer.forWho}
              </p>

              <ul className="space-y-2.5 mb-7 flex-1">
                {offer.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm text-muted-foreground leading-snug">
                    <Check size={15} className="text-ai-blue shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://cal.com/mananjindal/training"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-sm font-semibold transition-colors group ${
                  offer.featured
                    ? 'bg-ai-blue text-white hover:bg-ai-blue/90'
                    : 'border border-border text-foreground hover:bg-secondary'
                }`}
              >
                Discuss this engagement
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Honesty block — qualifying out saves everyone time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="rounded-xl border border-border p-6 lg:p-7">
            <h3 className="text-base font-semibold mb-3">How it works</h3>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>
                <span className="text-foreground font-medium">1 · Discovery call, 45 minutes, free.</span>{' '}
                We work out whether evaluation is actually your bottleneck. Sometimes it is not, and I
                will say so.
              </li>
              <li>
                <span className="text-foreground font-medium">2 · Written proposal.</span> Fixed scope,
                fixed price, defined deliverables and dates. No hourly billing.
              </li>
              <li>
                <span className="text-foreground font-medium">3 · Delivery.</span> Weekly written updates.
                You keep everything — code, datasets, documentation.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-border p-6 lg:p-7">
            <h3 className="text-base font-semibold mb-3">What I don&rsquo;t do</h3>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>Staff augmentation or general full-stack contracting</li>
              <li>Foundation-model training or ML research</li>
              <li>Prompt tweaking without an evaluation harness behind it — it does not hold up</li>
              <li>
                Engagements where nobody on your side owns the outcome. Evaluation needs a counterpart
                who can make decisions about quality.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 text-sm text-muted-foreground max-w-3xl"
        >
          Prices are in USD and exclude applicable taxes. Engagements are contracted through Pernicia
          Consultancy Pvt Ltd. Ranges reflect system complexity and eval-set size — the written proposal
          always names a single fixed number.
        </motion.p>
      </div>
    </section>
  )
}
