/**
 * Frontmatter parser for guides.
 * Same idea as parseFrontmatter.ts (no gray-matter in the browser bundle), but it also reads
 * the three list shapes guides use. Files stay valid YAML, so the build scripts can read them with gray-matter.
 *
 *   key: value                 scalar (true / false become booleans)
 *   key:                       then a list, one of:
 *     - plain text             list of strings
 *     - q: Question            list of maps (continuation lines are indented under the first key)
 *       a: Answer
 */
export type GuideFrontmatterValue = string | boolean | string[] | Record<string, string>[]
export type GuideFrontmatter = Record<string, GuideFrontmatterValue>

function unquote(raw: string): string {
  const value = raw.trim()
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\')
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'")
  }
  return value
}

function scalar(raw: string): string | boolean {
  const text = raw.trim()
  if (text === 'true') return true
  if (text === 'false') return false
  return unquote(text)
}

const KEY_VALUE = /^([A-Za-z_][\w-]*):(?:\s+(.*))?$/

function parseList(lines: string[]): string[] | Record<string, string>[] {
  const items: Array<string | Record<string, string>> = []
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (trimmed.startsWith('- ') || trimmed === '-') {
      const body = trimmed.slice(1).trim()
      const pair = KEY_VALUE.exec(body)
      if (pair) items.push({ [pair[1]]: unquote(pair[2] ?? '') })
      else items.push(unquote(body))
      continue
    }
    const last = items[items.length - 1]
    const pair = KEY_VALUE.exec(trimmed)
    if (pair && last && typeof last === 'object') last[pair[1]] = unquote(pair[2] ?? '')
  }
  if (items.every((item) => typeof item === 'string')) return items as string[]
  return items.filter((item): item is Record<string, string> => typeof item === 'object')
}

export function parseGuideFile(raw: string): { data: GuideFrontmatter; content: string } {
  const normalized = raw.replace(/^\uFEFF/, '')
  if (!normalized.startsWith('---')) return { data: {}, content: normalized.trim() }
  const end = normalized.indexOf('\n---', 3)
  if (end === -1) return { data: {}, content: normalized.trim() }

  const block = normalized.slice(4, end).split(/\r?\n/)
  const content = normalized.slice(end + 4).replace(/^\r?\n/, '').trim()
  const data: GuideFrontmatter = {}

  let i = 0
  while (i < block.length) {
    const line = block[i]
    const top = /^[A-Za-z_]/.test(line) ? KEY_VALUE.exec(line) : null
    i += 1
    if (!top) continue
    const key = top[1]
    const inline = (top[2] ?? '').trim()
    if (inline) {
      data[key] = scalar(inline)
      continue
    }
    const nested: string[] = []
    while (i < block.length && (block[i].trim() === '' || /^\s/.test(block[i]) || block[i].startsWith('- '))) {
      nested.push(block[i])
      i += 1
    }
    data[key] = parseList(nested)
  }

  return { data, content }
}
