import { useEffect, useState } from 'react'
import { Check } from '@phosphor-icons/react'
import {
  founder,
  founderChecks,
  founderEyebrow,
  founderFoot,
  founderParagraph,
  founderPlanViews,
  founderPriceLines,
} from '../data/founder'
import { getSignupUrl } from '../lib/appUrl'
import {
  fetchFounderSeatCounts,
  founderSeatSoldOut,
  seatsLeft,
  type FounderSeatCounts,
} from '../lib/founderSeatCounts'
import { PrimaryLink } from './site/Buttons'

/** Sign-up for a founder seat. Never carries an affiliate ref code. */
function founderHref(planId: 'solo' | 'growth'): string {
  const url = new URL(getSignupUrl())
  url.searchParams.delete('ref')
  url.searchParams.delete('ref_click')
  url.searchParams.delete('ref_at')
  url.searchParams.set('founder', planId)
  return url.toString()
}

export function FounderSeats() {
  const [counts, setCounts] = useState<FounderSeatCounts | null>(null)

  useEffect(() => {
    if (!founder.show) return
    let cancelled = false
    fetchFounderSeatCounts().then((next) => {
      if (!cancelled) setCounts(next)
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!founder.show) return null

  const plans = founderPlanViews()
  const [solo, growth] = plans
  if (!solo || !growth) return null

  return (
    <aside className="site-founder" aria-label="Founding member seats">
      <div className="site-founder-copy">
        <div className="site-founder-kicker">
          <span className="site-founder-pill">LAUNCH OFFER</span>
          <span className="site-founder-eyebrow">{founderEyebrow()}</span>
        </div>
        <h3>
          A full year of {solo.name} for <span className="site-founder-accent">${solo.price}</span>. Or {growth.name} for{' '}
          <span className="site-founder-accent">${growth.price}</span>.
        </h3>
        <p className="site-founder-lines">
          {founderPriceLines(plans).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p>{founderParagraph(plans)}</p>
        <ul>
          {founderChecks().map((line) => (
            <li key={line.text} className={line.highlight ? 'is-highlight' : undefined}>
              <Check size={16} aria-hidden />
              <span>{line.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="site-founder-options">
        {plans.map((plan) => {
          const count = counts?.[plan.id]
          const soldOut = count ? founderSeatSoldOut(count) : false
          const left = count ? seatsLeft(count) : 0
          return (
            <div key={plan.id} className="site-founder-option">
              <p className="site-founder-price">
                <span className="num">${plan.price}</span>
                <span className="site-founder-suffix">/ first year</span>
              </p>
              <p className="site-founder-was">
                <s>${plan.yearly}</s> {plan.wasRest}
              </p>
              <p className="site-founder-equiv">{plan.equiv}</p>
              {count ? (
                <div className="site-founder-claim">
                  {soldOut ? (
                    <p>Sold out</p>
                  ) : (
                    <p>
                      {count.claimed} of {count.seatLimit} claimed · {left} left
                    </p>
                  )}
                  {!soldOut && count.seatLimit > 0 ? (
                    <div
                      className="site-founder-meter"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={count.seatLimit}
                      aria-valuenow={Math.min(count.claimed, count.seatLimit)}
                      aria-label={`${count.claimed} of ${count.seatLimit} claimed`}
                    >
                      <span
                        style={{
                          width: `${Math.min(100, (count.claimed / count.seatLimit) * 100)}%`,
                        }}
                      />
                    </div>
                  ) : null}
                </div>
              ) : null}
              {soldOut ? (
                <button type="button" className="site-btn site-btn-primary site-btn-block" disabled>
                  {plan.cta}
                </button>
              ) : (
                <PrimaryLink href={founderHref(plan.id)} arrow={false} className="site-btn-block">
                  {plan.cta}
                </PrimaryLink>
              )}
              <p className="site-founder-fine">{plan.fine}</p>
            </div>
          )
        })}
      </div>
      <p className="site-founder-foot">{founderFoot()}</p>
    </aside>
  )
}
