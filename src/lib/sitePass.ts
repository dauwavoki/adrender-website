import { useEffect, useState } from 'react'

/**
 * The app sets an `adr_pass` cookie on .adrender.app while someone is signed in
 * (and removes it on sign-out). The website reads it to show "Open app" and sends
 * it with free-tool AI requests so signed-in visitors get their free daily uses.
 */
const COOKIE = 'adr_pass'

export function readSitePass(): string | null {
  if (typeof document === 'undefined') return null
  for (const part of document.cookie.split(';')) {
    const [name, ...rest] = part.trim().split('=')
    if (name === COOKIE) {
      const value = decodeURIComponent(rest.join('='))
      return value || null
    }
  }
  return null
}

/** False on the server and on first render (matches the prerendered HTML), then the real value. */
export function useSignedIn(): boolean {
  const [signedIn, setSignedIn] = useState(false)
  useEffect(() => {
    setSignedIn(readSitePass() !== null)
  }, [])
  return signedIn
}
