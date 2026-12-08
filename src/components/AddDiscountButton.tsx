import { useSyncExternalStore } from 'react'
import { banner, dispatchBannerPeek, isBannerActive } from '../data/banner'
import { BannerDither } from './BannerDither'
import { cx } from './site/cx'

function subscribe() {
  return () => {}
}

function getSnapshot() {
  return isBannerActive() && banner.discountPercent > 0
}

/** Matches the prerendered button, the same way the banner matches its HTML. */
function getServerSnapshot() {
  if (typeof document === 'undefined') return isBannerActive() && banner.discountPercent > 0
  const root = document.getElementById('root')
  if (!root?.hasChildNodes()) return isBannerActive() && banner.discountPercent > 0
  return root.querySelector('.site-add-discount') != null
}

type Props = {
  pressed: boolean
  disabled: boolean
  onToggle: () => void
}

export function AddDiscountButton({ pressed, disabled, onToggle }: Props) {
  const shown = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  if (!shown) return null
  /** On Monthly with the discount on. On Annual (button greyed) it reads Add Discount! again. */
  const added = pressed && !disabled

  return (
    <span
      className={cx('site-add-discount', pressed && 'is-on', disabled && 'is-disabled')}
      onPointerEnter={() => dispatchBannerPeek(true)}
      onPointerLeave={() => dispatchBannerPeek(false)}
    >
      <button
        type="button"
        className="site-add-discount-btn"
        aria-pressed={pressed}
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onToggle}
        onFocus={() => dispatchBannerPeek(true)}
        onBlur={() => dispatchBannerPeek(false)}
      >
        <BannerDither />
        <span className="site-add-discount-pill">
          {/* Both labels share one grid cell so the pill keeps the same width when it switches. */}
          <span className={cx('site-add-discount-label', added && 'is-hidden')} aria-hidden={added}>
            Add Discount!
          </span>
          <span className={cx('site-add-discount-label', !added && 'is-hidden')} aria-hidden={!added}>
            Discount added
          </span>
        </span>
      </button>
    </span>
  )
}
