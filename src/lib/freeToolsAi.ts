import { readSitePass } from './sitePass'

/**
 * Client for the free-tool-ai Edge Function (AdRender's own AI, the one behind the
 * support chat). Visitors get a few free uses a day; signed-in visitors (adr_pass
 * cookie from the app) get more, free.
 */
const FREE_TOOL_AI_URL = 'https://oxxsgplmsqajhvjveact.supabase.co/functions/v1/free-tool-ai'

export type FreeToolAiResult =
  | { ok: true; versions?: string[]; reply?: string; remaining: number; signedIn: boolean }
  | { ok: false; limit: boolean; signedIn: boolean; message: string }

export async function callFreeToolAi(body: Record<string, unknown>): Promise<FreeToolAiResult> {
  const pass = readSitePass()
  try {
    const res = await fetch(FREE_TOOL_AI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, ...(pass ? { pass } : {}) }),
    })
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    const signedIn = data.signed_in === true
    if (res.ok && data.ok === true) {
      return {
        ok: true,
        versions: Array.isArray(data.versions) ? data.versions.filter((v): v is string => typeof v === 'string') : undefined,
        reply: typeof data.reply === 'string' ? data.reply : undefined,
        remaining: typeof data.remaining === 'number' ? data.remaining : 0,
        signedIn,
      }
    }
    if (res.status === 429 || data.code === 'limit') {
      return { ok: false, limit: true, signedIn, message: '' }
    }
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
