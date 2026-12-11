/**
 * Keeps the X-Robots-Tag: noindex header rules in vercel.json in step with the content.
 *
 * Pages that must not be indexed (review guides, review tools, review comparisons, /articles-review, and the /guides and /tools
 * indexes while nothing is published on them) get a header rule each. Vercel reads vercel.json before the
 * build runs, so the rules are committed in the file, not generated during the build.
 *
 *   node scripts/noindex-headers.mjs          check: exit 1 when vercel.json is out of date
 *   node scripts/noindex-headers.mjs --write  rewrite the generated rules (npm run noindex:sync)
 *
 * Only entries whose single header is X-Robots-Tag: noindex, nofollow are managed here. Every other rule
 * (including the Content-Security-Policy ones) is left exactly as it is.
 */
import fs from 'node:fs'
import path from 'node:path'
import {
  ROOT,
  getPublishedGuides,
  getPublishedTools,
  getReviewComparisonSlugs,
  getReviewGuides,
  getReviewTools,
} from './site-urls.mjs'

const FILE = path.join(ROOT, 'vercel.json')
const VALUE = 'noindex, nofollow'

/** @param {{ headers?: { key: string, value: string }[] }} rule */
function isManaged(rule) {
  return (
    Array.isArray(rule.headers) &&
    rule.headers.length === 1 &&
    rule.headers[0].key === 'X-Robots-Tag' &&
    rule.headers[0].value === VALUE
  )
}

export function noindexPaths() {
  return [
    '/articles-review',
    ...(getPublishedGuides().length === 0 ? ['/guides'] : []),
    ...(getPublishedTools().length === 0 ? ['/tools'] : []),
    ...getReviewGuides().map((g) => `/guides/${g.slug}`),
    ...getReviewTools().map((t) => `/tools/${t.slug}`),
    ...getReviewComparisonSlugs().map((s) => `/vs-${s}`),
  ]
}

function build() {
  const raw = fs.readFileSync(FILE, 'utf8')
  const config = JSON.parse(raw)
  const kept = config.headers.filter((rule) => !isManaged(rule))
  const generated = noindexPaths().map((source) => ({ source, headers: [{ key: 'X-Robots-Tag', value: VALUE }] }))
  const next = JSON.stringify({ ...config, headers: [...kept, ...generated] }, null, 2) + '\n'
  return { raw, next }
}

/** Same content, whatever the whitespace or key order (Vercel may reformat vercel.json before the build runs). */
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]))
  }
  return value
}
const sameContent = (a, b) => JSON.stringify(canonical(JSON.parse(a))) === JSON.stringify(canonical(JSON.parse(b)))

const write = process.argv.includes('--write')
const { raw, next } = build()

if (sameContent(raw, next)) {
  console.log('[noindex] vercel.json noindex header rules are up to date')
} else if (write) {
  fs.writeFileSync(FILE, next)
  console.log('[noindex] vercel.json updated. Commit it with the content change.')
} else {
  const have = JSON.parse(raw).headers.filter(isManaged).map((r) => r.source)
  const want = noindexPaths()
  console.error(`[noindex] in vercel.json: ${JSON.stringify(have)}`)
  console.error(`[noindex] expected:       ${JSON.stringify(want)}`)
  console.error(
    '[noindex] vercel.json noindex header rules are out of date. Run: npm run noindex:sync, then commit vercel.json.\n' +
      'A review guide, tool or comparison needs its noindex header rule, and a published one must not keep it.',
  )
  process.exit(1)
}
