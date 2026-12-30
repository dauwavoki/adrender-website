export type PromoCodeOffer = {
  code: string
  discountPercent: number
}

export type PromoCodeLookup =
  | { status: 'ok'; offer: PromoCodeOffer }
  | { status: 'invalid' }
  | { status: 'error' }

const CODE_PATTERN = /^[A-Za-z0-9_-]{2,40}$/

function publicEnv(name: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY'): string {
  const value = import.meta.env[name]
  return typeof value === 'string' ? value.trim() : ''
}

function percentFrom(value: unknown): number | null {
  let parsed: number | null = null
  if (typeof value === 'number' && Number.isFinite(value)) parsed = value
  else if (typeof value === 'string' && value.trim() !== '') {
    const next = Number(value)
    if (Number.isFinite(next)) parsed = next
  }
  if (parsed === null || !(parsed > 0 && parsed <= 100)) return null
  return parsed
}

/**
 * Looks up an affiliate promo code. Invalid when the code is the wrong shape
 * or the offer is not active. Error when env is missing or the call fails.
 */
export async function lookupPromoCode(raw: string): Promise<PromoCodeLookup> {
  const code = raw.trim()
  if (!CODE_PATTERN.test(code)) return { status: 'invalid' }

  const url = publicEnv('VITE_SUPABASE_URL').replace(/\/+$/, '')
  const key = publicEnv('VITE_SUPABASE_ANON_KEY')
  if (!url || !key) return { status: 'error' }

  try {
    const response = await fetch(`${url}/rest/v1/rpc/affiliate_code_offer`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_code: code }),
    })
    if (!response.ok) return { status: 'error' }
    const body: unknown = await response.json()
    if (!Array.isArray(body)) return { status: 'error' }
    if (body.length === 0) return { status: 'invalid' }

    const row = body[0]
    if (!row || typeof row !== 'object') return { status: 'error' }
    const record = row as Record<string, unknown>
    const discountPercent = percentFrom(record.discount_percent)
    if (discountPercent === null) return { status: 'error' }
    const returned = typeof record.code === 'string' ? record.code.trim() : code
    return {
      status: 'ok',
      offer: {
        code: CODE_PATTERN.test(returned) ? returned : code,
        discountPercent,
      },
    }
  } catch {
    return { status: 'error' }
  }
}
