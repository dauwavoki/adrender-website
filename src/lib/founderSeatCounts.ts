export type FounderPlanKey = 'solo' | 'growth'

export type FounderSeatCount = {
  enabled: boolean
  seatLimit: number
  claimed: number
}

export type FounderSeatCounts = Partial<Record<FounderPlanKey, FounderSeatCount>>

function publicEnv(name: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY'): string {
  const value = import.meta.env[name]
  return typeof value === 'string' ? value.trim() : ''
}

function countFrom(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) return Math.trunc(value)
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const parsed = Number(value)
    if (Number.isSafeInteger(parsed)) return parsed
  }
  return null
}

function planKey(name: unknown): FounderPlanKey | null {
  if (typeof name !== 'string') return null
  const key = name.trim().toLowerCase()
  if (key === 'solo' || key === 'growth') return key
  return null
}

/**
 * Live founder counts from the app. Null when env is missing or the call fails,
 * so the card can hide the counter instead of showing a stand-in number.
 */
export async function fetchFounderSeatCounts(): Promise<FounderSeatCounts | null> {
  const url = publicEnv('VITE_SUPABASE_URL').replace(/\/+$/, '')
  const key = publicEnv('VITE_SUPABASE_ANON_KEY')
  if (!url || !key) return null

  try {
    const response = await fetch(`${url}/rest/v1/rpc/founder_seat_counts`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: '{}',
    })
    if (!response.ok) return null
    const body: unknown = await response.json()
    if (!Array.isArray(body)) return null

    const counts: FounderSeatCounts = {}
    for (const row of body) {
      if (!row || typeof row !== 'object') continue
      const record = row as Record<string, unknown>
      const id = planKey(record.tier_name)
      if (!id || counts[id]) continue
      const seatLimit = countFrom(record.seat_limit)
      const claimed = countFrom(record.claimed)
      if (seatLimit === null || claimed === null || typeof record.enabled !== 'boolean') continue
      counts[id] = { enabled: record.enabled, seatLimit, claimed }
    }
    return counts
  } catch {
    return null
  }
}

export function seatsLeft(count: FounderSeatCount): number {
  return Math.max(0, count.seatLimit - count.claimed)
}

export function founderSeatSoldOut(count: FounderSeatCount): boolean {
  return count.enabled === false || count.claimed >= count.seatLimit
}
