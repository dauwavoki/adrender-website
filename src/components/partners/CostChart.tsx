type Row = { label: string; low: number; high: number; note: string; isUs?: boolean }

/** 20 new ads a week ≈ 87 a month. Per-ad prices from 2026 design price guides. */
const ROWS: Row[] = [
  { label: 'Freelance designer', low: 1300, high: 5200, note: '$15–$60 per static ad', },
  { label: 'Agency', low: 8700, high: 21700, note: '$100–$250+ per static ad' },
  { label: 'AdRender Solo plan', low: 19, high: 19, note: 'Up to 150 image ads a month', isUs: true },
]

const MAX = 21700

function usd(n: number) {
  return `$${n.toLocaleString('en-US')}`
}

export function CostChart({ caption = true }: { caption?: boolean }) {
  return (
    <figure className="pp-chart">
      <div className="pp-chart-rows">
        {ROWS.map((row) => {
          const lowPct = Math.max((row.low / MAX) * 100, 0.6)
          const highPct = Math.max((row.high / MAX) * 100, 0.6)
          return (
            <div key={row.label} className={row.isUs ? 'pp-chart-row is-us' : 'pp-chart-row'}>
              <div className="pp-chart-head">
                <span className="pp-chart-name">{row.label}</span>
                <span className="pp-chart-value">
                  {row.low === row.high ? usd(row.low) : `${usd(row.low)}–${usd(row.high)}`}
                  <span> / month</span>
                </span>
              </div>
              <div className="pp-chart-track" aria-hidden>
                <span className="pp-chart-high" style={{ width: `${highPct}%` }} />
                <span className="pp-chart-low" style={{ width: `${lowPct}%` }} />
              </div>
              <p className="pp-chart-note">{row.note}</p>
            </div>
          )
        })}
      </div>
      {caption ? (
        <figcaption className="pp-chart-caption">
          Cost of about 87 static ads a month (20 a week, a common pace for brands running Meta and TikTok ads).
          Designer and agency prices from 2026 design price guides. AdRender: 1 token per 1K image ad.
        </figcaption>
      ) : null}
    </figure>
  )
}
