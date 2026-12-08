import { tiers } from './pricing'

/**
 * Founder seats. PREVIEW ONLY while `show` is true.
 * Must be false before this branch merges to main (app checkout not built yet).
 */
export const founder = {
  show: false, // Off on the live site until the app founder checkout exists. Set true (on a branch) to preview.
  seatsPerPlan: 100,
  // Shows "0 of 100 claimed" until the app checkout exists (Mark, Dec 8 2026). Later these come from the app. null = hide the counter.
  claimed: { solo: 0 as number | null, growth: 0 as number | null },
  plans: [
    { id: 'solo', name: 'Solo', price: 99, monthly: 19, perMonth: '8.25' },
    { id: 'growth', name: 'Growth', price: 299, monthly: 49, perMonth: '24.92' },
  ],
} as const

const YEARLY_EXPECTED = { solo: 228, growth: 588 } as const
const TOKENS_EXPECTED = { solo: '150', growth: '400' } as const

export type FounderPlanId = (typeof founder.plans)[number]['id']

const EXPECTED_PRICE_LINES = ['Solo is $19/month, $228 a year.', 'Growth is $49/month, $588 a year.'] as const

const EXPECTED_PARAGRAPH =
  'The first 100 founding members on each plan pay $99 or $299 for their whole first year, then carry on at the regular monthly price. Same plan, same tokens, same limits, from day one.'

const EXPECTED_EYEBROW = 'FOUNDING MEMBERS · 100 SEATS EACH'

/** `highlight: true` = shown as the highlighted line. */
const EXPECTED_CHECKS = [
  { text: 'Every feature of the plan, nothing held back', highlight: false },
  { text: 'All your monthly tokens, every month', highlight: false },
  { text: '2 months token carry-over during your founder year', highlight: true },
  { text: 'Early access to new AI models and skills', highlight: false },
] as const

const EXPECTED_FOOT =
  "Founder price covers your first year only. Changing plan during that year ends it, with no credit for the unused part. Can't be combined with other discounts. Web app only."

function tierFor(id: FounderPlanId) {
  const tier = tiers.find((item) => item.id === id)
  if (!tier) throw new Error(`Pricing tier ${id} is missing`)
  return tier
}

/** Token count from the plan's feature line in pricing.ts, not a hand-copied number. */
function tokensPerMonth(id: FounderPlanId): string {
  const tier = tierFor(id)
  const line = tier.features.find((feature) => feature.endsWith(' tokens/mo'))
  if (!line) throw new Error(`Pricing tier ${id} has no tokens feature`)
  if (!tier.features.includes('No watermarks')) {
    throw new Error(`Pricing tier ${id} is missing No watermarks`)
  }
  if (tier.features.length < 2) throw new Error(`Pricing tier ${id} has no feature list`)
  const count = line.slice(0, -' tokens/mo'.length)
  if (count !== TOKENS_EXPECTED[id]) {
    throw new Error(`Pricing tier ${id} tokens ${count} !== ${TOKENS_EXPECTED[id]}`)
  }
  return `${count} tokens a month`
}

/** Struck-through yearly figure: monthly × 12. Asserted against 228 / 588. */
function yearlyAtMonthly(id: FounderPlanId, monthly: number): number {
  const yearly = monthly * 12
  if (yearly !== YEARLY_EXPECTED[id]) {
    throw new Error(`Founder yearly for ${id} is ${yearly}, expected ${YEARLY_EXPECTED[id]}`)
  }
  const tier = tierFor(id)
  if (tier.monthly !== monthly) {
    throw new Error(`Founder monthly for ${id} does not match pricing.ts`)
  }
  if (tier.name !== founder.plans.find((plan) => plan.id === id)?.name) {
    throw new Error(`Founder name for ${id} does not match pricing.ts`)
  }
  return yearly
}

function perMonthFromPrice(price: number): string {
  return (Math.round((price / 12) * 100) / 100).toFixed(2)
}

export type FounderPlanView = {
  id: FounderPlanId
  name: string
  price: number
  monthly: number
  yearly: number
  perMonth: string
  tokensLabel: string
  claimed: number | null
  wasRest: string
  equiv: string
  cta: string
  fine: string
}

const EXPECTED_PLANS: Record<FounderPlanId, Pick<FounderPlanView, 'equiv' | 'cta' | 'fine' | 'wasRest'>> = {
  solo: {
    wasRest: "a year at Solo's monthly rate",
    equiv: "That's $8.25 a month · 150 tokens a month",
    cta: 'Claim a Solo founding seat →',
    fine: '$99 charged today · then $19/mo after your first year · cancel anytime',
  },
  growth: {
    wasRest: "a year at Growth's monthly rate",
    equiv: "That's $24.92 a month · 400 tokens a month",
    cta: 'Claim a Growth founding seat →',
    fine: '$299 charged today · then $49/mo after your first year · cancel anytime',
  },
}

export function founderPlanViews(): FounderPlanView[] {
  return founder.plans.map((plan) => {
    const tokensLabel = tokensPerMonth(plan.id)
    const perMonth = perMonthFromPrice(plan.price)
    if (perMonth !== plan.perMonth) {
      throw new Error(`Founder per-month for ${plan.id} is ${perMonth}, data says ${plan.perMonth}`)
    }
    const view: FounderPlanView = {
      id: plan.id,
      name: plan.name,
      price: plan.price,
      monthly: plan.monthly,
      yearly: yearlyAtMonthly(plan.id, plan.monthly),
      perMonth: plan.perMonth,
      tokensLabel,
      claimed: founder.claimed[plan.id],
      wasRest: `a year at ${plan.name}'s monthly rate`,
      equiv: `That's $${plan.perMonth} a month · ${tokensLabel}`,
      cta: `Claim a ${plan.name} founding seat →`,
      fine: `$${plan.price} charged today · then $${plan.monthly}/mo after your first year · cancel anytime`,
    }
    const expected = EXPECTED_PLANS[plan.id]
    if (
      view.wasRest !== expected.wasRest ||
      view.equiv !== expected.equiv ||
      view.cta !== expected.cta ||
      view.fine !== expected.fine
    ) {
      throw new Error(`Founder copy drifted for ${plan.id}`)
    }
    return view
  })
}

/** The two "Plan is $X/month, $Y a year." lines, each shown on its own line. */
export function founderPriceLines(views: FounderPlanView[]): string[] {
  const lines = views.map((plan) => `${plan.name} is $${plan.monthly}/month, $${plan.yearly} a year.`)
  if (lines.join('|') !== EXPECTED_PRICE_LINES.join('|')) throw new Error('Founder price lines drifted')
  return lines
}

export function founderParagraph(views: FounderPlanView[]): string {
  const solo = views.find((plan) => plan.id === 'solo')
  const growth = views.find((plan) => plan.id === 'growth')
  if (!solo || !growth) throw new Error('Founder plans must include Solo and Growth')
  const paragraph = `The first ${founder.seatsPerPlan} founding members on each plan pay $${solo.price} or $${growth.price} for their whole first year, then carry on at the regular monthly price. Same plan, same tokens, same limits, from day one.`
  if (paragraph !== EXPECTED_PARAGRAPH) throw new Error('Founder paragraph drifted')
  return paragraph
}

export function founderEyebrow(): string {
  const eyebrow = `FOUNDING MEMBERS · ${founder.seatsPerPlan} SEATS EACH`
  if (eyebrow !== EXPECTED_EYEBROW) throw new Error('Founder eyebrow drifted')
  return eyebrow
}

export function founderChecks(): readonly { text: string; highlight: boolean }[] {
  return EXPECTED_CHECKS
}

export function founderFoot(): string {
  return EXPECTED_FOOT
}
