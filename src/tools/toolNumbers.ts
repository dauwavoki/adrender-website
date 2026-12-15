/** Shared number helpers for the calculator tools. */

/** Reads a typed number: allows commas, a currency sign and a % sign. Undefined when empty or not a number. */
export function parseAmount(value: string): number | undefined {
  const cleaned = value.replace(/[,\s$€£%]/g, '')
  if (cleaned === '') return undefined
  const n = Number(cleaned)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

export function money(n: number): string {
  if (!Number.isFinite(n)) return '–'
  return n >= 100
    ? n.toLocaleString('en-US', { maximumFractionDigits: 0 })
    : n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function whole(n: number): string {
  if (!Number.isFinite(n)) return '–'
  return Math.round(n).toLocaleString('en-US')
}

export function percent(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '–'
  return `${n.toFixed(digits)}%`
}
