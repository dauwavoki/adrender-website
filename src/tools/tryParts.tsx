import { useEffect, useState, type ChangeEvent } from 'react'
import { withSrc } from '../data/guides'
import { FREE_RENDERS_OPEN } from '../data/showcaseTemplates'
import { getSignupUrl } from '../lib/appUrl'

const MAX_BYTES = 10 * 1024 * 1024

/** One image picked from the visitor's device, shown as a preview. Nothing is uploaded yet. */
export function ImagePick({
  id,
  label,
  onChange,
}: {
  id: string
  label: string
  onChange?: (file: File | null) => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setPreview(null)
      return undefined
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function pick(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null
    setNote(null)
    if (next && !/^image\/(png|jpeg|webp)$/.test(next.type)) {
      setNote('Pick a PNG, JPG or WebP image.')
      return
    }
    if (next && next.size > MAX_BYTES) {
      setNote('That file is over 10 MB. Pick a smaller copy.')
      return
    }
    setFile(next)
    onChange?.(next)
  }

  return (
    <div className="site-field">
      <label className="site-label" htmlFor={id}>
        {label}
      </label>
      <input id={id} type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} />
      {note ? <p className="tool-hint">{note}</p> : null}
      {preview ? (
        <div className="tool-resize-preview">
          <img src={preview} alt="" />
        </div>
      ) : null}
    </div>
  )
}

/** The Render button while free renders on the website are still off. */
export function RenderBar({
  label,
  disabled,
  src,
  thing,
}: {
  label: string
  disabled: boolean
  /** Signup source tag, like tool-ad-cloner. */
  src: string
  /** What the visitor would make, like "this ad". */
  thing: string
}) {
  const [note, setNote] = useState<string | null>(null)
  const href = withSrc(getSignupUrl(), src)
  return (
    <>
      <div className="tool-fit-row">
        <button
          type="button"
          className="site-btn site-btn-primary"
          disabled={disabled}
          onClick={() =>
            setNote(
              `Free renders on this page open soon. Sign up free and you can make ${thing} in the app now, with your free tokens.`,
            )
          }
        >
          {label}
        </button>
        <span className="tool-hint">
          {FREE_RENDERS_OPEN ? 'Free to try: 2 renders without an account.' : 'Free renders on this page open soon.'}
        </span>
      </div>
      {note ? (
        <p className="tool-hint" aria-live="polite">
          {note} <a href={href}>Sign up free</a>
        </p>
      ) : null}
    </>
  )
}
