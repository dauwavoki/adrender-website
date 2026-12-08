/**
 * Top promo banner. Change the offer, the link, or the last day it shows by editing this object.
 * `endsAt` is the last calendar day the banner is visible, through end of day in America/New_York.
 * The banner and the Add Discount! button both read from here.
 */
const refCode = 'BLACKFRIDDZF'

export const BANNER_PEEK_EVENT = 'adrender:banner-peek'

export function dispatchBannerPeek(active: boolean) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(BANNER_PEEK_EVENT, { detail: { active } }))
}

export const banner = {
  name: 'Black Friday + Cyber Monday',
  shortName: 'Black Friday',
  discountPercent: 50,
  refCode,
  firstMonthOnly: true,
  href: 'https://app.adrender.app/?ref=' + refCode,
  endsAt: '2026-12-31',
  wide: {
    before: '🖤 Black Friday + Cyber Monday 🔥 ',
    strong: '50% Super Discount',
    after: ' on your first month — until Dec 31! ',
    cta: 'Claim it →',
  },
  narrow: {
    before: '🔥 Black Friday + Cyber Monday: ',
    strong: '50% off',
    after: ' until Dec 31 →',
  },
} as const

const BANNER_TIME_ZONE = 'America/New_York'

/** YYYY-MM-DD in America/New_York. */
export function bannerCalendarDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: BANNER_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  return `${value('year')}-${value('month')}-${value('day')}`
}

/** Visible through the end of `banner.endsAt` in America/New_York. Hidden from the next calendar day. */
export function isBannerActive(now: Date = new Date()): boolean {
  return bannerCalendarDate(now) <= banner.endsAt
}
