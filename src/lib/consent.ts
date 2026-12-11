/**
 * Bridge to the consent loader in index.html (window.adrConsent).
 * The loader holds Google Analytics, Microsoft Clarity and the Meta Pixel
 * until the visitor's choice allows them. This file only reads and saves that choice.
 */
export type ConsentChoice = { analytics: boolean; marketing: boolean }

type ConsentApi = {
  /** True when this visitor must opt in before tracking (UK, EEA, Switzerland and similar). */
  required: boolean
  /** Saved choice, or null if the visitor has not chosen yet. */
  choice: () => ConsentChoice | null
  /** Choice in effect now: the saved one, or this region's default. */
  current: () => ConsentChoice | null
  save: (choice: ConsentChoice) => void
  open: () => void
}

declare global {
  interface Window {
    adrConsent?: ConsentApi
  }
}

export function consentApi(): ConsentApi | undefined {
  if (typeof window === 'undefined') return undefined
  return window.adrConsent
}

export function openCookieSettings() {
  consentApi()?.open()
}
