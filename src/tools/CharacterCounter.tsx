import { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { COPY_PLACEMENTS, PLATFORMS, SPECS_CHECKED, countCharacters, type TextField } from './adSpecs'
import { FitForMe } from './FitForMe'

type Status = { tone: 'ok' | 'warn' | 'over'; text: string }

function statusFor(count: number, field: TextField): Status {
  if (field.max !== undefined && count > field.max) {
    return { tone: 'over', text: `Over the limit by ${count - field.max}` }
  }
  if (field.suggested !== undefined && count > field.suggested) {
    return { tone: 'warn', text: `Past the suggested ${field.suggested}, may be cut off` }
  }
  if (count === 0) return { tone: 'ok', text: 'Empty' }
  return { tone: 'ok', text: 'Fits' }
}

function limitText(field: TextField): string {
  if (field.max !== undefined && field.suggested !== undefined) return `${field.suggested} suggested, ${field.max} max`
  if (field.max !== undefined) return `${field.max} max`
  if (field.suggested !== undefined) return `About ${field.suggested}`
  return 'No figure listed'
}

type Group = 'Main text' | 'Headline' | 'Description'
const GROUPS: Group[] = ['Main text', 'Headline', 'Description']

function groupOf(field: string): Group | undefined {
  if (['Primary text', 'Introductory text', 'Post copy', 'Ad text'].includes(field)) return 'Main text'
  if (['Headline', 'Card headline', 'Website headline', 'Title', 'Product title'].includes(field)) return 'Headline'
  if (['Description', 'Card description'].includes(field)) return 'Description'
  return undefined
}

/** Type ad copy, see the count against each platform's limit or suggested length. */
export function CharacterCounter() {
  const id = useId()
  const [placementId, setPlacementId] = useState(COPY_PLACEMENTS[0].id)
  const [texts, setTexts] = useState<Record<string, string>>({})
  const [group, setGroup] = useState<Group>('Headline')
  const [line, setLine] = useState('')

  const placement = COPY_PLACEMENTS.find((p) => p.id === placementId) ?? COPY_PLACEMENTS[0]

  const everywhere = useMemo(
    () =>
      COPY_PLACEMENTS.flatMap((p) =>
        p.fields
          .filter((field) => groupOf(field.field) === group)
          .map((field) => ({ placement: p, field, count: countCharacters(line, p.doubleWidth) })),
      ),
    [group, line],
  )
  const fitCount = everywhere.filter((row) => statusFor(row.count, row.field).tone === 'ok').length

  return (
    <div className="tool">
      <section className="tool-panel" aria-labelledby={`${id}-one`}>
        <h2 id={`${id}-one`} className="site-h3">
          Check your copy for one placement
        </h2>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-placement`}>
            Placement
          </label>
          <select
            id={`${id}-placement`}
            className="site-input tool-select"
            value={placementId}
            onChange={(event) => setPlacementId(event.target.value)}
          >
            {PLATFORMS.map((platform) => {
              const options = COPY_PLACEMENTS.filter((p) => p.platform === platform)
              if (options.length === 0) return null
              return (
                <optgroup key={platform} label={platform}>
                  {options.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.placement}
                    </option>
                  ))}
                </optgroup>
              )
            })}
          </select>
        </div>

        {placement.fields.map((field) => {
          const value = texts[field.field] ?? ''
          const count = countCharacters(value, placement.doubleWidth)
          const status = statusFor(count, field)
          const inputId = `${id}-${field.field.replace(/\s+/g, '-').toLowerCase()}`
          return (
            <div key={field.field} className="site-field tool-copy-field">
              <div className="tool-field-head">
                <label className="site-label" htmlFor={inputId}>
                  {field.field}
                </label>
                <span className="tool-limit">{limitText(field)}</span>
              </div>
              <textarea
                id={inputId}
                className="site-textarea tool-textarea"
                rows={field.field.includes('text') || field.field === 'Post copy' ? 3 : 1}
                value={value}
                placeholder={`Type or paste your ${field.field.toLowerCase()}`}
                onChange={(event) => setTexts((prev) => ({ ...prev, [field.field]: event.target.value }))}
              />
              <div className="tool-field-foot">
                <span className="num">
                  {count}
                  {field.max !== undefined ? ` / ${field.max}` : field.suggested !== undefined ? ` / ${field.suggested}` : ''}{' '}
                  characters
                </span>
                <span className={`tool-status is-${status.tone}`} aria-live="polite">
                  {status.text}
                </span>
              </div>
              <p className="tool-hint">{field.note}</p>
              {(field.suggested ?? field.max) !== undefined ? (
                <FitForMe
                  key={`${placement.id}-${field.field}`}
                  text={value}
                  field={field.field}
                  placement={placement.placement}
                  target={(field.suggested ?? field.max) as number}
                  doubleWidth={placement.doubleWidth}
                  over={status.tone !== 'ok'}
                  onUse={(next) => setTexts((prev) => ({ ...prev, [field.field]: next }))}
                />
              ) : null}
            </div>
          )
        })}
        {placement.doubleWidth ? (
          <p className="tool-hint">Google counts Chinese, Japanese and Korean characters as two each. This counter does too.</p>
        ) : null}
        <p className="tool-hint">
          More on this placement: <Link to={placement.guide}>{placement.placement} guide</Link>.
        </p>
      </section>

      <section className="tool-panel" aria-labelledby={`${id}-all`}>
        <h2 id={`${id}-all`} className="site-h3">
          Check one line against every platform
        </h2>
        <div className="site-pills" role="group" aria-label="Kind of text">
          {GROUPS.map((option) => (
            <button
              key={option}
              type="button"
              className={`site-pill${group === option ? ' is-selected' : ''}`}
              aria-pressed={group === option}
              onClick={() => setGroup(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="site-field">
          <label className="site-label" htmlFor={`${id}-line`}>
            Your {group.toLowerCase()}
          </label>
          <input
            id={`${id}-line`}
            className="site-input"
            value={line}
            placeholder={`Type your ${group.toLowerCase()}`}
            onChange={(event) => setLine(event.target.value)}
          />
        </div>
        {line.trim() === '' ? (
          <p className="tool-empty">Type a line above to see which platforms it fits.</p>
        ) : (
          <>
          <p className="tool-count" aria-live="polite">
            Fits {fitCount} of {everywhere.length}
          </p>
          <div className="site-table-wrap">
            <table className="site-table site-table-stack tool-table">
              <thead>
                <tr>
                  <th scope="col">Placement</th>
                  <th scope="col">Field</th>
                  <th scope="col">Limit</th>
                  <th scope="col">Count</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {everywhere.map(({ placement: p, field, count }) => {
                  const status = statusFor(count, field)
                  return (
                    <tr key={`${p.id}-${field.field}`}>
                      <td data-label="Placement">
                        <Link to={p.guide} className="tool-link">
                          {p.placement}
                        </Link>
                      </td>
                      <td data-label="Field">{field.field}</td>
                      <td data-label="Limit">{limitText(field)}</td>
                      <td data-label="Count" className="num">
                        {count}
                      </td>
                      <td data-label="Result">
                        <span className={`tool-status is-${status.tone}`}>{status.text}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          </>
        )}
      </section>

      <p className="tool-source">
        Limits and suggested lengths come from each platform's ads help or developer docs, checked {SPECS_CHECKED}. A
        limit is the most the platform accepts. A suggested length is where the text starts to get cut off with a See
        more link, so the words after it are read only by people who tap.
      </p>

      <div className="tool-notes">
        <h2 className="site-h3">How the count works</h2>
        <p>
          Each letter, space, number, emoji or punctuation mark counts as one character, the way the platforms count
          them. Google counts double-width characters, such as Chinese, Japanese and Korean, as two, and the counter
          does the same for Google placements. Your text stays in your browser.
        </p>
        <h2 className="site-h3">Write to the shortest limit you run</h2>
        <p>
          If one ad runs on several placements, write the headline to the shortest one so it reads in full everywhere.
          The <Link to="/guides/write-facebook-ad-copy">Facebook ad copy guide</Link> and the{' '}
          <Link to="/guides/google-responsive-search-ad-headlines">Google headline guide</Link> have formulas and
          examples. In AdRender, every product gets hooks, headlines and calls to action written for it, each with a
          performance score and a safety check, so you can pick a line that already fits.
        </p>
      </div>
    </div>
  )
}
