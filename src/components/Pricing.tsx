import { Fragment, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check } from '@phosphor-icons/react'
import type { Billing, Tier } from '../data/pricing'
import { tiers } from '../data/pricing'
import { banner } from '../data/banner'
import { getSignupUrl } from '../lib/appUrl'
import type { PromoCodeOffer } from '../lib/promoCode'
import { TokenBuys } from './TokenBuys'
import { FAQ_TOKEN_ROLLOVER_ID } from '../data/faq'
import { SplitTitle } from './site/SplitTitle'
import { PrimaryLink, SecondaryLink, TextLink } from './site/Buttons'
import { cx } from './site/cx'
import { AddDiscountButton } from './AddDiscountButton'
import { PromoCodeBox } from './PromoCodeBox'
import { FounderSeats } from './FounderSeats'
import { BannerDither } from './BannerDither'
import { AppSumoBanner } from './AppSumoBanner'

/** Landing pages still include the rollover FAQ. The homepage links to /faq. */
function tokenRolloverHref(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (path.startsWith('/lp/')) return `#${FAQ_TOKEN_ROLLOVER_ID}`
  return `/faq#${FAQ_TOKEN_ROLLOVER_ID}`
}

function formatFirstMonth(monthly: number, percent: number): string {
  const amount = (monthly * (100 - percent)) / 100
  const cents = Math.round(amount * 100)
  const whole = Math.trunc(cents / 100)
  const rem = Math.abs(cents % 100)
  if (rem === 0) return `$${whole.toLocaleString('en-US')}`
  return `$${whole.toLocaleString('en-US')}.${String(rem).padStart(2, '0')}`
}

function withRef(href: string, ref: string): string {
  const url = new URL(href)
  if ((url.searchParams.get('ref') ?? '').toLowerCase() !== ref.toLowerCase()) {
    // A different code than the remembered affiliate link: drop that link's click.
    url.searchParams.delete('ref_click')
    url.searchParams.delete('ref_at')
  }
  url.searchParams.set('ref', ref)
  return url.toString()
}

/** Paid plans only, and only while Annual is selected. Free has no annual price. */
function annualCarryLine(tier: Tier, billing: Billing, feature: string): boolean {
  return billing === 'annual' && tier.annual !== null && tier.monthly > 0 && feature.endsWith(' tokens/mo')
}

function PriceBlock({
  billing,
  monthly,
  annual,
  discounted,
  discountPercent,
}: {
  billing: Billing
  monthly: number
  annual: number | null
  discounted: boolean
  discountPercent: number
}) {
  const isMonthly = billing === 'monthly' || annual === null
  const showDeal = discounted && isMonthly && monthly > 0

  if (showDeal) {
    const suffix = banner.firstMonthOnly ? '/1st mo' : '/mo'
    return (
      <div className="site-plan-deal">
        <p className="site-plan-price is-deal">
          <span className="num">{formatFirstMonth(monthly, discountPercent)}</span>
          <span className="site-plan-suffix">{suffix}</span>
        </p>
        <p className="site-plan-price is-was">
          <span className="num">${monthly}</span>
          <span className="site-plan-suffix">/mo</span>
        </p>
        <p className="site-plan-deal-note">
          discounted price
          <span className="site-plan-deal-line" aria-hidden="true">
            <BannerDither />
          </span>
        </p>
      </div>
    )
  }

  const display = isMonthly ? (monthly === 0 ? '$0' : `$${monthly}`) : `$${annual!.toLocaleString('en-US')}`
  const suffix = isMonthly ? '/mo' : '/yr'

  return (
    <p className="site-plan-price">
      <span className="num">{display}</span>
      <span className="site-plan-suffix">{suffix}</span>
    </p>
  )
}

function TierCard({
  tier,
  billing,
  signupUrl,
  discounted,
  discountPercent,
}: {
  tier: Tier
  billing: Billing
  signupUrl: string
  discounted: boolean
  discountPercent: number
}) {
  return (
    <article className={tier.popular ? 'site-plan is-popular' : 'site-plan'}>
      <div className="site-plan-head">
        <h3>{tier.name}</h3>
        {tier.popular ? <span className="site-badge">Most popular</span> : null}
      </div>
      {tier.tagline ? <p className="site-meta">{tier.tagline}</p> : null}
      {tier.id === 'free' ? (
        <p className="site-meta">No card required. Spin up ads and see if AdRender fits your workflow.</p>
      ) : null}
      <div className="site-plan-price-slot">
        {tier.annual === null && billing === 'annual' ? (
          <p className="site-plan-price">—</p>
        ) : (
          <PriceBlock
            billing={billing}
            monthly={tier.monthly}
            annual={tier.annual}
            discounted={discounted}
            discountPercent={discountPercent}
          />
        )}
      </div>
      <ul>
        {tier.outputLine ? (
          <li>
            <Check size={16} aria-hidden />
            <span>{tier.outputLine}</span>
          </li>
        ) : null}
        {tier.features.map((feature) => (
          <Fragment key={feature}>
            <li>
              <Check size={16} aria-hidden />
              <span>{feature}</span>
            </li>
            {annualCarryLine(tier, billing, feature) ? (
              <li className="site-plan-carry">
                <Check size={16} aria-hidden />
                <span>+ 2 months token carry-over</span>
              </li>
            ) : null}
          </Fragment>
        ))}
      </ul>
      <div className="site-plan-cta">
        {tier.popular ? (
          <PrimaryLink href={signupUrl} className="site-btn-block">
            Start free
          </PrimaryLink>
        ) : (
          <SecondaryLink href={signupUrl} className="site-btn-block">
            Start free
          </SecondaryLink>
        )}
      </div>
    </article>
  )
}

/** Same href the prerender writes, so the first client paint matches the HTML. */
const PRICING_SIGNUP_PRERENDER = 'https://app.adrender.app/signup'

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly')
  const [discountOn, setDiscountOn] = useState(false)
  const [promo, setPromo] = useState<PromoCodeOffer | null>(null)
  const [baseSignup, setBaseSignup] = useState(PRICING_SIGNUP_PRERENDER)
  const promoOn = !banner.show && promo != null
  const dealVisible = banner.show ? discountOn && billing === 'monthly' : promoOn && billing === 'monthly'
  const discountPercent = banner.show ? banner.discountPercent : (promo?.discountPercent ?? 0)
  let signupUrl = baseSignup
  if (banner.show) {
    if (dealVisible) signupUrl = withRef(baseSignup, banner.refCode)
  } else if (promo) {
    signupUrl = withRef(baseSignup, promo.code)
  }
  const { pathname, search } = useLocation()
  const rolloverHref = tokenRolloverHref(pathname)

  useEffect(() => {
    setBaseSignup(getSignupUrl())
  }, [pathname, search])

  return (
    <section id="pricing" className="site-section scroll-mt-28">
      <div className="site-column">
        <SplitTitle as="h2" lead="Simple pricing." rest="Serious output." />
        <p className="site-lead" style={{ marginTop: 12 }}>
          Choose monthly or annual.
        </p>
        <FounderSeats />
        <div className="site-billing">
          {banner.show ? (
            <AddDiscountButton
              pressed={discountOn}
              disabled={billing === 'annual'}
              onToggle={() => setDiscountOn((on) => !on)}
            />
          ) : (
            <PromoCodeBox
              applied={promo}
              disabled={billing === 'annual'}
              onApply={setPromo}
              onRemove={() => setPromo(null)}
            />
          )}
          <div className="site-segment is-inline" role="radiogroup" aria-label="Billing period">
            <span className={cx('site-segment-thumb', billing === 'annual' && 'is-annual')} aria-hidden="true" />
            <button
              type="button"
              role="radio"
              aria-checked={billing === 'monthly'}
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={billing === 'annual'}
              aria-pressed={billing === 'annual'}
              className="site-annual-btn"
              onClick={() => setBilling('annual')}
            >
              Annual
              <span className="site-badge site-annual-badge">20% off</span>
            </button>
          </div>
          <TextLink href={rolloverHref} className={cx('site-carry', billing === 'annual' && 'is-on')}>
            + 2 months token carry-over
          </TextLink>
        </div>
        <div className="site-plan-grid">
          {tiers.map((tier) => (
            <TierCard
              key={tier.id}
              tier={tier}
              billing={billing}
              signupUrl={signupUrl}
              discounted={dealVisible}
              discountPercent={discountPercent}
            />
          ))}
        </div>
        <TokenBuys />
        <AppSumoBanner />
      </div>
    </section>
  )
}
