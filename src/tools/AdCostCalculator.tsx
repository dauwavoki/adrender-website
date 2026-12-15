import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { money, parseAmount, whole } from './toolNumbers'

type Field = { key: string; label: string; placeholder: string; hint: string }

const FIELDS: Field[] = [
  { key: 'budget', label: 'Budget', placeholder: '1,000', hint: 'What you plan to spend, in any currency.' },
  { key: 'cpm', label: 'CPM', placeholder: '12', hint: 'Cost per 1,000 impressions.' },
  { key: 'ctr', label: 'Click-through rate (%)', placeholder: '1.2', hint: 'Clicks per 100 impressions.' },
  { key: 'cvr', label: 'Conversion rate (%)', placeholder: '2.5', hint: 'Sales or sign-ups per 100 clicks.' },
]

/** Ad cost calculator: from budget, CPM, CTR and conversion rate to impressions, clicks, CPC, conversions and CPA. */
export function AdCostCalculator() {
  const id = useId()
  const [values, setValues] = useState<Record<string, string>>({})
  const num = (key: string) => parseAmount(values[key] ?? '')

  const budget = num('budget')
  const cpm = num('cpm')
  const ctr = num('ctr')
  const cvr = num('cvr')

  const impressions = budget !== undefined && cpm ? (budget / cpm) * 1000 : undefined
  const clicks = impressions !== undefined && ctr !== undefined ? impressions * (ctr / 100) : undefined
  const cpc = budget !== undefined && clicks ? budget / clicks : undefined
  const conversions = clicks !== undefined && cvr !== undefined ? clicks * (cvr / 100) : undefined
  const cpa = budget !== undefined && conversions ? budget / conversions : undefined

  const anything = impressions !== undefined

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          Your numbers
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

        {!anything ? (
          <p className="tool-empty">Type a budget and a CPM to see what the money buys. Add the two rates for clicks and sales.</p>
        ) : (
          <dl className="tool-stats" aria-live="polite">
            <div>
              <dt>Impressions</dt>
              <dd className="num">{whole(impressions)}</dd>
            </div>
            <div>
              <dt>Clicks</dt>
              <dd className="num">{clicks !== undefined ? whole(clicks) : '–'}</dd>
            </div>
            <div>
              <dt>Cost per click</dt>
              <dd className="num">{cpc !== undefined ? money(cpc) : '–'}</dd>
            </div>
            <div>
              <dt>Conversions</dt>
              <dd className="num">{conversions !== undefined ? whole(conversions) : '–'}</dd>
            </div>
            <div>
              <dt>Cost per conversion</dt>
              <dd className="num">{cpa !== undefined ? money(cpa) : '–'}</dd>
            </div>
            <div>
              <dt>Conversions per 1,000 impressions</dt>
              <dd className="num">
                {ctr !== undefined && cvr !== undefined ? ((ctr * cvr) / 10).toFixed(2) : '–'}
              </dd>
            </div>
          </dl>
        )}
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">How the math works</h2>
        <p>
          Impressions are the budget divided by the CPM, times 1,000. Clicks are impressions times the click-through
          rate, and conversions are clicks times the conversion rate. Cost per click and cost per conversion are the
          budget divided by each.
        </p>
        <h2 className="site-h3">Where the numbers move</h2>
        <p>
          The CPM is set by the auction, so it changes by audience, season and placement. The click-through rate is
          the part the ad itself moves most. A fresh creative that doubles it halves the cost per click at the same
          CPM. To see whether a cost per conversion makes money, put your margin into the{' '}
          <Link to="/tools/break-even-roas-calculator">break-even ROAS calculator</Link>.
        </p>
      </div>
    </div>
  )
}
