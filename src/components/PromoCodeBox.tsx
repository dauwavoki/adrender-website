import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { currentAffiliateRef } from '../lib/affiliateRef'
import { lookupPromoCode, type PromoCodeOffer } from '../lib/promoCode'
import { cx } from './site/cx'

type Status = 'idle' | 'checking' | 'invalid' | 'error'

type Props = {
  applied: PromoCodeOffer | null
  disabled: boolean
  onApply: (offer: PromoCodeOffer) => void
  onRemove: () => void
}

function offerLabel(percent: number): string {
  const shown = Number.isInteger(percent) ? String(percent) : String(percent)
  return `${shown}% off first month`
}

export function PromoCodeBox({ applied, disabled, onApply, onRemove }: Props) {
  const inputId = useId()
  const messageId = useId()
  const [value, setValue] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const userEdited = useRef(false)
  const onApplyRef = useRef(onApply)
  onApplyRef.current = onApply

  useEffect(() => {
    let cancelled = false
    const ref = currentAffiliateRef()
    if (!ref) return
    lookupPromoCode(ref.code).then((result) => {
      if (cancelled || userEdited.current) return
      if (result.status === 'ok') onApplyRef.current(result.offer)
    })
    return () => {
      cancelled = true
    }
  }, [])

  async function applyCode(raw: string) {
    if (disabled || status === 'checking' || applied) return
    userEdited.current = true
    setStatus('checking')
    const result = await lookupPromoCode(raw)
    if (result.status === 'ok') {
      setValue(result.offer.code)
      setStatus('idle')
      onApply(result.offer)
      return
    }
    setStatus(result.status === 'invalid' ? 'invalid' : 'error')
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void applyCode(value)
  }

  const checking = status === 'checking'
  const visibleMessage = disabled
    ? ''
    : status === 'invalid'
      ? "That code isn't active."
      : status === 'error'
        ? "We couldn't check that code. Please try again."
        : ''
  const message = disabled
    ? 'Codes work on monthly plans'
    : visibleMessage ||
      (applied
        ? `${applied.code} applied, ${offerLabel(applied.discountPercent)}`
        : checking
          ? 'Checking code'
          : '')
  return (
    <div className={cx('site-promo-code', disabled && 'is-disabled')}>
      <form className="site-promo-code-box" onSubmit={onSubmit}>
        {applied ? null : (
          <label htmlFor={inputId} className="sr-only">
            Promo code
          </label>
        )}
        {applied ? (
          <div className="site-promo-code-applied" role="group" aria-label="Promo code">
            <span className="site-promo-code-value">{applied.code}</span>
            <span className="site-promo-code-offer">
              {/* Both labels share one grid cell so the box keeps its width on Annual. */}
              <span className={cx(!disabled && 'is-hidden')} aria-hidden={!disabled}>
                Monthly plans only
              </span>
              <span className={cx(disabled && 'is-hidden')} aria-hidden={disabled}>
                {applied ? offerLabel(applied.discountPercent) : ''}
              </span>
            </span>
            <button
              type="button"
              className="site-promo-code-remove"
              onClick={() => {
                userEdited.current = true
                setValue('')
                setStatus('idle')
                onRemove()
              }}
              disabled={disabled}
              aria-label="Remove promo code"
            >
              ×
            </button>
          </div>
        ) : (
          <>
            <input
              id={inputId}
              className="site-promo-code-input"
              type="text"
              name="promo-code"
              autoComplete="off"
              spellCheck={false}
              placeholder={disabled ? 'Monthly plans only' : 'Promo code'}
              value={value}
              disabled={disabled}
              aria-invalid={status === 'invalid' || status === 'error'}
              aria-describedby={message ? messageId : undefined}
              onChange={(event) => {
                userEdited.current = true
                setValue(event.target.value)
                if (status === 'invalid' || status === 'error') setStatus('idle')
              }}
            />
            <button type="submit" className="site-promo-code-apply" disabled={disabled || checking}>
              Apply
            </button>
          </>
        )}
      </form>
      <p
        id={messageId}
        className={cx('site-promo-code-msg', !visibleMessage && 'is-empty')}
        aria-live="polite"
      >
        {message}
      </p>
    </div>
  )
}
