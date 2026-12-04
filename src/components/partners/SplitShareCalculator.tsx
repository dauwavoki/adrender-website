import { useId, useState } from 'react'
import { tiers } from '../../data/pricing'

/** Example pool shown on the page. AdRender sets the pool per campaign period. */
export const EXAMPLE_POOL = 70
const MAX_DISCOUNT = 50
const MIN_COMMISSION = 20
const SERVICE_FEE = 0.05

const PAID = tiers.filter((t) => t.monthly > 0)

function usd(value: number) {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function SplitShareCalculator() {
  const id = useId()
  const minDiscount = EXAMPLE_POOL - MAX_DISCOUNT >= MIN_COMMISSION ? EXAMPLE_POOL - MAX_DISCOUNT : 0
  const maxDiscount = Math.min(MAX_DISCOUNT, EXAMPLE_POOL - MIN_COMMISSION)
  const [discount, setDiscount] = useState(Math.round(EXAMPLE_POOL / 2))
  const commission = EXAMPLE_POOL - discount
  const fill = ((discount - minDiscount) / (maxDiscount - minDiscount)) * 100

  return (
    <div className="pp-calc">
      <div className="pp-calc-top">
        <div>
          <p className="pp-calc-num">{discount}%</p>
          <p className="pp-calc-label">Customer discount</p>
          <p className="pp-calc-sub">first month, monthly plans</p>
        </div>
        <div className="pp-calc-right">
          <p className="pp-calc-num is-earn">{commission}%</p>
          <p className="pp-calc-label">Your commission</p>
          <p className="pp-calc-sub">every month, for up to 12 months</p>
        </div>
      </div>

      <label htmlFor={`${id}-slider`} className="sr-only">
        Customer discount
      </label>
      <input
        id={`${id}-slider`}
        className="pp-slider"
        type="range"
        min={minDiscount}
        max={maxDiscount}
        step={1}
        value={discount}
        onChange={(e) => setDiscount(Number(e.target.value))}
        style={{ ['--pp-fill' as string]: `${fill}%` }}
        aria-valuetext={`${discount}% customer discount, ${commission}% commission`}
      />
      <div className="pp-slider-ends" aria-hidden>
        <span>More for you ({EXAMPLE_POOL - minDiscount}% commission)</span>
        <span>More for your customers ({maxDiscount}% off)</span>
      </div>

      <div className="pp-calc-table-wrap">
        <table className="pp-calc-table">
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Customer pays, month 1</th>
              <th scope="col">You earn, month 1</th>
              <th scope="col">You earn, months 2–12</th>
              <th scope="col">You earn if they stay 12 months</th>
            </tr>
          </thead>
          <tbody>
            {PAID.map((tier) => {
              const first = tier.monthly * (1 - discount / 100)
              const firstPay = first * (1 - SERVICE_FEE) * (commission / 100)
              const later = tier.monthly * (1 - SERVICE_FEE) * (commission / 100)
              return (
                <tr key={tier.id}>
                  <th scope="row">
                    {tier.name} <span>{usd(tier.monthly)}/mo</span>
                  </th>
                  <td data-label="Customer pays, month 1">{usd(first)}</td>
                  <td data-label="You earn, month 1">{usd(firstPay)}</td>
                  <td data-label="You earn, months 2–12">{usd(later)} / mo</td>
                  <td className="is-total" data-label="If they stay 12 months">{usd(firstPay + later * 11)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="pp-calc-note">
        Example with a {EXAMPLE_POOL}% pool. Your payout is the amount the customer pays after a 5% service fee,
        times your commission. Yearly plans get no code discount; you earn your commission once on the yearly
        payment. Plan prices can change.
      </p>
    </div>
  )
}
