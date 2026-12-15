import { useId, useMemo, useState } from 'react'
import { CopyButton } from './CopyButton'

type Preset = {
  id: string
  label: string
  source: string
  medium: string
  campaign: string
  content: string
  term: string
  note: string
}

/** Dynamic values each ads manager fills in at click time. Checked against each platform's help pages, December 2026. */
const PRESETS: Preset[] = [
  {
    id: 'meta',
    label: 'Meta (Facebook and Instagram)',
    source: '{{site_source_name}}',
    medium: 'paid_social',
    campaign: '{{campaign.name}}',
    content: '{{ad.name}}',
    term: '{{adset.name}}',
    note: 'Meta fills in the double-brace values when the ad is clicked. Paste the part after the ? into URL parameters in the ad, not into the website URL.',
  },
  {
    id: 'google',
    label: 'Google Ads',
    source: 'google',
    medium: 'cpc',
    campaign: '{campaignid}',
    content: '{creative}',
    term: '{keyword}',
    note: 'Google fills in the single-brace values. With auto-tagging on, Google Analytics also reads the gclid it adds, so UTMs are mostly for other tools. Paste the part after the ? into Final URL suffix.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    source: 'tiktok',
    medium: 'paid_social',
    campaign: '__CAMPAIGN_NAME__',
    content: '__CID_NAME__',
    term: '__AID_NAME__',
    note: 'TikTok fills in the double-underscore values: campaign, ad group and creative names. Paste the part after the ? into URL parameters on the ad.',
  },
  {
    id: 'custom',
    label: 'Fixed values',
    source: '',
    medium: '',
    campaign: '',
    content: '',
    term: '',
    note: 'Type your own values for email, newsletters, influencers or anywhere that has no dynamic values.',
  },
]

const FIELDS = [
  { key: 'source', label: 'Source', param: 'utm_source', hint: 'Where the click comes from, such as facebook or newsletter.' },
  { key: 'medium', label: 'Medium', param: 'utm_medium', hint: 'The type of traffic, such as paid_social, cpc or email.' },
  { key: 'campaign', label: 'Campaign', param: 'utm_campaign', hint: 'The campaign name or ID.' },
  { key: 'content', label: 'Content', param: 'utm_content', hint: 'Which ad or creative. Optional.' },
  { key: 'term', label: 'Term', param: 'utm_term', hint: 'Keyword or ad group. Optional.' },
] as const

type Key = (typeof FIELDS)[number]['key']

/** Keeps the platform placeholders readable instead of percent-encoding their braces. */
function encodeValue(value: string): string {
  return encodeURIComponent(value.trim())
    .replace(/%7B/gi, '{')
    .replace(/%7D/gi, '}')
}

/** UTM link builder with Meta, Google and TikTok presets. */
export function UtmBuilder() {
  const id = useId()
  const [url, setUrl] = useState('')
  const [presetId, setPresetId] = useState(PRESETS[0].id)
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0]
  const [values, setValues] = useState<Record<Key, string>>({
    source: PRESETS[0].source,
    medium: PRESETS[0].medium,
    campaign: PRESETS[0].campaign,
    content: PRESETS[0].content,
    term: PRESETS[0].term,
  })

  function choose(next: string) {
    const p = PRESETS.find((item) => item.id === next) ?? PRESETS[0]
    setPresetId(p.id)
    setValues({ source: p.source, medium: p.medium, campaign: p.campaign, content: p.content, term: p.term })
  }

  const query = useMemo(
    () =>
      FIELDS.filter((f) => values[f.key].trim() !== '')
        .map((f) => `${f.param}=${encodeValue(values[f.key])}`)
        .join('&'),
    [values],
  )

  const base = url.trim()
  const validUrl = /^https?:\/\/[^\s]+\.[^\s]+/i.test(base)
  const full = validUrl && query ? `${base}${base.includes('?') ? '&' : '?'}${query}` : ''
  const missing = !values.source.trim() || !values.medium.trim() || !values.campaign.trim()

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-in`}>
        <h2 id={`${id}-in`} className="site-h3">
          Build your link
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-url`}>
            Page the ad links to
          </label>
          <input
            id={`${id}-url`}
            className="site-input"
            inputMode="url"
            placeholder="https://yourstore.com/products/your-product"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-preset`}>
            Ad platform
          </label>
          <select id={`${id}-preset`} className="site-input tool-select" value={presetId} onChange={(e) => choose(e.target.value)}>
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="tool-hint">{preset.note}</p>
        </div>
        <div className="tool-calc-inputs">
          {FIELDS.map((field) => (
            <div key={field.key} className="site-field">
              <label className="site-label" htmlFor={`${id}-${field.key}`}>
                {field.label} <span className="tool-sub">{field.param}</span>
              </label>
              <input
                id={`${id}-${field.key}`}
                className="site-input"
                value={values[field.key]}
                placeholder={field.key === 'source' ? 'facebook' : field.key === 'medium' ? 'paid_social' : ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
              />
              <p className="tool-hint">{field.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-out`}>
        <h2 id={`${id}-out`} className="site-h3">
          Your link
        </h2>
        {!base ? (
          <p className="tool-empty">Paste the page your ad links to.</p>
        ) : !validUrl ? (
          <p className="tool-empty">Start the address with https:// so it opens from the ad.</p>
        ) : (
          <>
            <div className="tool-utm-row" aria-live="polite">
              <code className="tool-code">{full || base}</code>
              <CopyButton text={full || base} label="Copy the full link" />
            </div>
            {query ? (
              <div className="tool-utm-row">
                <code className="tool-code">{query}</code>
                <CopyButton text={query} label="Copy only the parameters" />
              </div>
            ) : null}
            <p className="tool-hint">
              {missing
                ? 'Source, medium and campaign are the three that reports need. Fill those in at least.'
                : 'The second line is the part after the ?, for the URL parameters box in an ads manager.'}
            </p>
          </>
        )}
      </section>

      <div className="tool-notes">
        <h2 className="site-h3">Keep the names consistent</h2>
        <p>
          Reports group by exact text, so facebook, Facebook and fb show as three sources. Pick lowercase names once and
          reuse them. Dynamic values save typing and keep names matched to what the ads manager shows.
        </p>
      </div>
    </div>
  )
}
