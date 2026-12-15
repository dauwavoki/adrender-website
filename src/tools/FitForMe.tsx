import { useState } from 'react'
import { withSrc } from '../data/guides'
import { getSignupUrl } from '../lib/appUrl'
import { callFreeToolAi } from '../lib/freeToolsAi'
import { useSignedIn } from '../lib/sitePass'
import { countCharacters } from './adSpecs'
import { CopyButton } from './CopyButton'

type Props = {
  text: string
  field: string
  placement: string
  /** Character target: the suggested length where there is one, else the limit. */
  target: number
  doubleWidth?: boolean
  /** True when the text is over the target: the button reads "Fit it for me". Otherwise "Rewrite with AI". */
  over: boolean
  onUse: (text: string) => void
}

/** "Fit it for me": AdRender's AI rewrites text that runs long, in three versions that fit. */
export function FitForMe({ text, field, placement, target, doubleWidth, over, onUse }: Props) {
  const signedIn = useSignedIn()
  const [busy, setBusy] = useState(false)
  const [versions, setVersions] = useState<string[]>([])
  const [note, setNote] = useState<string | null>(null)
  const [limitHit, setLimitHit] = useState(false)

  async function run() {
    setBusy(true)
    setNote(null)
    setLimitHit(false)
    const result = await callFreeToolAi({ action: 'fit', text, field, placement, limit: target })
    setBusy(false)
    if (result.ok) {
      // Leave out a version that only repeats what was typed.
      const list = (result.versions ?? []).filter((v) => v.trim() !== text.trim())
      setVersions(list)
      if (list.length === 0) setNote('No version fit this time. Try again, or shorten it by hand.')
      else if (!result.signedIn) {
        setNote(
          result.remaining === 1
            ? '1 free try left today. With a free AdRender account you can keep using it.'
            : `${result.remaining} free tries left today. With a free AdRender account you can keep using it.`,
        )
      }
      return
    }
    setVersions([])
    if (result.limit) {
      setLimitHit(true)
      setNote(
        result.signedIn
          ? 'You have used today’s AI rewrites. They reset tomorrow.'
          : 'You have used today’s free tries. Sign up and it stays free to use, with no card needed.',
      )
      return
    }
    setNote(result.message)
  }

  return (
    <div className="tool-fit">
      <div className="tool-fit-row">
        <button
          type="button"
          className="site-btn site-btn-secondary site-btn-sm"
          onClick={run}
          disabled={busy || !text.trim()}
        >
          {busy ? 'Rewriting…' : over ? 'Fit it for me' : 'Rewrite with AI'}
        </button>
        <span className="tool-hint">
          {over
            ? `AdRender’s AI rewrites it to ${target} characters or fewer.`
            : `AdRender’s AI writes 3 new versions in ${target} characters or fewer.`}{' '}
          {signedIn ? 'Free with your account.' : 'A few free tries a day, free to use when you sign up.'}
        </span>
      </div>
      {versions.length > 0 ? (
        <ul className="tool-fit-list">
          {versions.map((version) => (
            <li key={version} className="tool-fit-item">
              <span className="tool-fit-text">{version}</span>
              <span className="tool-fit-actions">
                <span className="num tool-limit">{countCharacters(version, doubleWidth)} characters</span>
                <button type="button" className="tool-copy" onClick={() => onUse(version)}>
                  Use this
                </button>
                <CopyButton text={version} label={`Copy: ${version}`} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {note ? (
        <p className="tool-hint" aria-live="polite">
          {note}
          {limitHit && !signedIn ? (
            <>
              {' '}
              <a href={withSrc(getSignupUrl(), 'tool-ad-copy-character-limits')}>Sign up free</a>
            </>
          ) : null}
        </p>
      ) : null}
    </div>
  )
}
