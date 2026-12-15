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

type CallResult = { ok: true; data: Record<string, unknown>; signedIn: boolean } | { ok: false; limit: boolean; signedIn: boolean; message: string }

async function call(body: Record<string, unknown>): Promise<CallResult> {
  const pass = readSitePass()
  try {
    const res = await fetch(FREE_TOOL_TRY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, ...(pass ? { pass } : {}) }),
    })
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    const signedIn = data.signed_in === true
    if (res.ok && data.ok === true) return { ok: true, data, signedIn }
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

function strings(raw: unknown): string[] {
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : []
}

export type LibraryAd = { image: string; brand: string | null; aspect_ratio: string | null; running_days: number | null }

export async function browseTemplates(args: { niche?: string; q?: string; offset?: number }) {
  const result = await call({ action: 'templates', ...args })
  if (!result.ok) return result
  const templates = Array.isArray(result.data.templates)
    ? (result.data.templates as LibraryAd[]).filter((t) => t && typeof t.image === 'string')
    : []
  return { ok: true as const, templates, hasMore: result.data.has_more === true, signedIn: result.signedIn }
}

export async function writeAdCopy(args: { product: string; details?: string; audience?: string; platform?: string }) {
  const result = await call({ action: 'copy', ...args })
  if (!result.ok) return result
  return {
    ok: true as const,
    headlines: strings(result.data.headlines),
    primaryTexts: strings(result.data.primary_texts),
    descriptions: strings(result.data.descriptions),
    remaining: typeof result.data.remaining === 'number' ? result.data.remaining : 0,
    signedIn: result.signedIn,
  }
}
