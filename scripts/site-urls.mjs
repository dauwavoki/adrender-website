/**
 * Shared route discovery for sitemap + SSG.
 * Sources of truth: static routes, src/data/comparisons.tsx slugs,
 * src/data/solutions.ts slugs, src/data/landingPages.ts slugs,
 * src/content/blog/*.md
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const ROOT = path.resolve(__dirname, '..')
export const SITE_ORIGIN = 'https://adrender.app'

/** @param {unknown} value */
function asDateString(value) {
  if (typeof value === 'string') return value.slice(0, 10)
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  return undefined
}

/** @returns {string[]} comparison URL slugs (e.g. 'canva') */
export function getComparisonSlugs() {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/comparisons.tsx'), 'utf8')
  // Only top-level config entries use `slug: '...'` (helper functions use parameters).
  const slugs = [...src.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1])
  return [...new Set(slugs)]
}

/** @returns {string[]} solution URL slugs (e.g. 'creative-fatigue') */
export function getSolutionSlugs() {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/solutions.ts'), 'utf8')
  const slugs = [...src.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1])
  return [...new Set(slugs)]
}

/** @returns {string[]} landing-page URL slugs (e.g. 'easiest-ad-tool') */
export function getLandingPageSlugs() {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/landingPages.ts'), 'utf8')
  const slugs = [...src.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1])
  return [...new Set(slugs)]
}

/** @returns {{ slug: string, publishedDate: string, updatedDate?: string }[]} */
export function getBlogPostsMeta() {
  const dir = path.join(ROOT, 'src/content/blog')
  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8')
      const { data } = matter(raw)
      const slug = typeof data.slug === 'string' ? data.slug : undefined
      const publishedDate = asDateString(data.publishedDate)
      const updatedDate = asDateString(data.updatedDate)
      if (!slug || !publishedDate) {
        throw new Error(`Blog post ${file} missing required frontmatter (slug, publishedDate)`)
      }
      return { slug, publishedDate, updatedDate }
    })
}

/**
 * Every path prerendered / listed in the sitemap (leading slash, no trailing slash except home).
 * @returns {string[]}
 */
/** Prerendered but kept out of the sitemap, RSS and llms.txt (review pages). */
export const HIDDEN_ROUTES = ['/tutorials-test']

export function getAllRoutes() {
  const comparisonPaths = getComparisonSlugs().map((s) => `/vs-${s}`)
  const solutionPaths = getSolutionSlugs().map((s) => `/solutions/${s}`)
  const landingPaths = getLandingPageSlugs().map((s) => `/lp/${s}`)
  const blogPaths = getBlogPostsMeta().map((p) => `/blog/${p.slug}`)
  return [
    '/',
    '/about',
    '/faq',
    '/affiliates',
    '/partners',
    '/contact',
    '/terms',
    '/privacy',
    ...comparisonPaths,
    '/solutions',
    ...solutionPaths,
    ...landingPaths,
    '/blog',
    '/changelog',
    '/tutorials',
    ...blogPaths,
  ]
}
