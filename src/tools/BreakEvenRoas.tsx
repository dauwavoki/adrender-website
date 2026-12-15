import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { money, parseAmount, percent } from './toolNumbers'

type Field = { key: string; label: string; placeholder: string; hint: string }

const FIELDS: Field[] = [
  { key: 'price', label: 'Selling price', placeholder: '60', hint: 'What the customer pays for one order.' },
  { key: 'cost', label: 'Product cost', placeholder: '18', hint: 'What the goods cost you.' },
  { key: 'shipping', label: 'Shipping and packing', placeholder: '6', hint: 'Leave empty if the customer pays it.' },
  { key: 'fees', label: 'Payment and platform fees (%)', placeholder: '3', hint: 'Card and store fees as a share of the price.' },
  { key: 'actual', label: 'Your current ROAS (optional)', placeholder: '2.4', hint: 'Revenue divided by ad spend, from your ads manager.' },
]

/** Break-even ROAS: the return on ad spend where an order neither makes nor loses money. */
export function BreakEvenRoas() {
  const id = useId()
  const [values, setValues] = useState<Record<string, string>>({})
  const num = (key: string) => parseAmount(values[key] ?? '')

  const price = num('price')
  const cost = num('cost') ?? 0
  const shipping = num('shipping') ?? 0
  const feesPct = num('fees') ?? 0
  const actual = num('actual')

  const profit = price !== undefined ? price - cost - shipping - price * (feesPct / 100) : undefined
  const margin = price && profit !== undefined ? profit / price : undefined
  const roas = margin !== undefined && margin > 0 ? 1 / margin : undefined
  // Ad spend per order is the price divided by the ROAS, so what is left is profit minus that.
  const afterAds = actual && roas !== undefined && price !== undefined && profit !== undefined ? profit - price / actual : undefined
  const verdict =
    afterAds !== undefined && actual
      ? afterAds >= 0
        ? { tone: 'ok', text: `At a ROAS of ${actual.toFixed(2)} you keep about ${money(afterAds)} per order after ads.` }
        : { tone: 'over', text: `At a ROAS of ${actual.toFixed(2)} you lose about ${money(-afterAds)} per order after ads.` }
      : undefined

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          One order
        </h2>
        <div className="tool-calc-inputs">
          {FIELDS.map((field) => (
            <div key={field.key} className="site-field">
              <label className="site-label" htmlFor={`${id}-${field.key}`}>
                {field.label}
              </label>
              <input
                id={`${id}-${field.key}`}
                className="site-input"
                inputMode="decimal"
                placeholder={field.placeholder}
                value={values[field.key] ?? ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
              />
              <p className="tool-hint">{field.hint}</p>
            </div>
          ))}
        </div>

        {price === undefined ? (
          <p className="tool-empty">Type a selling price and your costs to see the ROAS you need to break even.</p>
        ) : margin === undefined || margin <= 0 ? (
          <p className="tool-empty">Your costs are at or above the price, so no ROAS breaks even. Check the numbers.</p>
        ) : (
          <>
            <dl className="tool-stats" aria-live="polite">
              <div>
                <dt>Break-even ROAS</dt>
                <dd className="num">{roas!.toFixed(2)}</dd>
              </div>
              <div>
                <dt>Profit per order before ads</dt>
                <dd className="num">{money(profit!)}</dd>
              </div>
              <div>
                <dt>Margin</dt>
                <dd className="num">{percent(margin * 100)}</dd>
              </div>
              <div>
                <dt>Most you can pay per sale</dt>
                <dd className="num">{money(profit!)}</dd>
              </div>
            </dl>
            {verdict ? (
              <p className={`tool-status is-${verdict.tone}`} aria-live="polite">
                {verdict.text}
              </p>
            ) : null}
          </>
        )}
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">How it is worked out</h2>
        <p>
          Profit before ads is the price minus the product cost, shipping and fees. Divide it by the price for the
          margin. Break-even ROAS is 1 divided by that margin: at a 40% margin, every 1 spent on ads has to bring in 2.50
          in sales just to cover itself. Above that number each sale makes money, below it each sale loses money.
        </p>
        <h2 className="site-h3">Repeat buyers change the picture</h2>
        <p>
          This counts one order. If customers come back, a first sale below break-even can still pay off, so some
          stores aim for break-even on the first order and profit on the second. To see what a budget buys in clicks
          and sales, use the <Link to="/tools/ad-cost-calculator">ad cost calculator</Link>.
        </p>
      </div>
    </div>
  )
}
