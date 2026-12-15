import { readSitePass } from './sitePass'

/**
 * Client for the free-tool-try Edge Function: hands-on free versions of AdRender's own
 * skills (store scan now; free renders once they are switched on).
 */
const FREE_TOOL_TRY_URL = 'https://oxxsgplmsqajhvjveact.supabase.co/functions/v1/free-tool-try'

export type ScannedProduct = { name: string; image: string | null; images: string[]; pageUrl: string | null }

export type ScanResult =
  | {
      ok: true
      url: string
      products: ScannedProduct[]
      more: boolean
      message: string | null
      remaining: number
      signedIn: boolean
    }
  | { ok: false; limit: boolean; signedIn: boolean; message: string }

export async function scanStore(url: string): Promise<ScanResult> {
  const pass = readSitePass()
  try {
    const res = await fetch(FREE_TOOL_TRY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'scan', url, ...(pass ? { pass } : {}) }),
    })
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    const signedIn = data.signed_in === true
    if (res.ok && data.ok === true) {
      const products = Array.isArray(data.products)
        ? (data.products as ScannedProduct[]).filter((p) => p && typeof p.name === 'string')
        : []
      return {
        ok: true,
        url: typeof data.url === 'string' ? data.url : url,
        products,
        more: data.more === true,
        message: typeof data.message === 'string' ? data.message : null,
        remaining: typeof data.remaining === 'number' ? data.remaining : 0,
        signedIn,
      }
    }
    if (res.status === 429 || data.code === 'limit') return { ok: false, limit: true, signedIn, message: '' }
    return {
      ok: false,
      limit: false,
      signedIn,
      message: typeof data.error === 'string' ? data.error : 'Something went wrong. Please try again.',
    }
  } catch {
    return { ok: false, limit: false, signedIn: false, message: 'Could not reach AdRender. Check your connection and try again.' }
  }
}
