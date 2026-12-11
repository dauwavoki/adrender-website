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

/**
 * Comparison pages waiting for review (src/data/comparisonDrafts.ts). Live at /vs-<slug> but noindex,
 * so they are never in getComparisonSlugs, the sitemap or llms.txt.
 * @returns {string[]}
 */
export function getReviewComparisonSlugs() {
  const file = path.join(ROOT, 'src/data/comparisonDrafts.ts')
  if (!fs.existsSync(file)) return []
  const src = fs.readFileSync(file, 'utf8')
  const slugs = [...src.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1])
  const published = new Set(getComparisonSlugs())
  const both = slugs.filter((s) => published.has(s))
  if (both.length > 0) {
    throw new Error(`Comparison slug in both comparisons.tsx and comparisonDrafts.ts: ${both.join(', ')}`)
  }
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
 * Guides: src/content/guides/<slug>.md. review: true = live at its URL but unlisted and noindex.
 * @returns {{ slug: string, title: string, description: string, category: string, date: string, review: boolean }[]}
 */
export function readGuides() {
  const dir = path.join(ROOT, 'src/content/guides')
  if (!fs.existsSync(dir)) return []
  const guides = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const { data } = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
      const slug = typeof data.slug === 'string' ? data.slug.trim() : ''
      const title = typeof data.title === 'string' ? data.title.trim() : ''
      const description = typeof data.description === 'string' ? data.description.trim() : ''
      const category = typeof data.category === 'string' ? data.category.trim() : ''
      const date = asDateString(data.date)
      if (!slug || !title || !description || !category || !date || typeof data.review !== 'boolean') {
        throw new Error(`Guide ${file} needs title, description, category, slug, date and review (true or false)`)
      }
      if (file !== `${slug}.md`) throw new Error(`Guide ${file}: the file name must be <slug>.md (slug is "${slug}")`)
      return { slug, title, description, category, date, review: data.review }
    })
  guides.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  return guides
}

export const getPublishedGuides = () => readGuides().filter((g) => !g.review)
export const getReviewGuides = () => readGuides().filter((g) => g.review)

/**
 * Tools: src/data/tools.json (the React component for each lives in src/tools).
 * @returns {{ slug: string, title: string, description: string, category: string, date: string, review: boolean }[]}
 */
export function readTools() {
  const file = path.join(ROOT, 'src/data/tools.json')
  if (!fs.existsSync(file)) return []
  const tools = JSON.parse(fs.readFileSync(file, 'utf8'))
  for (const tool of tools) {
    if (!tool.slug || !tool.title || !tool.description || !tool.category || !tool.date || typeof tool.review !== 'boolean') {
      throw new Error(`tools.json entry needs slug, title, description, category, date and review: ${JSON.stringify(tool)}`)
    }
  }
  return tools
}

export const getPublishedTools = () => readTools().filter((t) => !t.review)
export const getReviewTools = () => readTools().filter((t) => t.review)

/**
 * Tutorials that get their own page (/tutorials/<id>): entries marked `page: true` that are live (no `test: true`)
 * and built from `stories`. Same rule as TUTORIAL_PAGES in src/components/ShowcaseTest/tutorials.ts.
 * Reads that file as text, so the check below stops the build if its layout changes.
 * @returns {string[]}
 */
export function getTutorialPageIds() {
  const src = fs.readFileSync(path.join(ROOT, 'src/components/ShowcaseTest/tutorials.ts'), 'utf8')
  const start = src.indexOf('const LIST: Tutorial[] = [')
  const end = src.indexOf('\n]\n', start)
  if (start === -1 || end === -1) throw new Error('tutorials.ts: could not find the LIST array')
  const list = src.slice(start, end)
  const blocks = [...list.matchAll(/\n  \{\n([\s\S]*?)\n  \},?(?=\n|$)/g)].map((m) => m[1])
  const idCount = [...list.matchAll(/^    id: /gm)].length
  if (blocks.length !== idCount) {
    throw new Error(`tutorials.ts: found ${blocks.length} entries but ${idCount} ids; update getTutorialPageIds`)
  }
  const ids = []
  for (const block of blocks) {
    const id = /^    id: ['"]([^'"]+)['"]/m.exec(block)?.[1]
    if (!id) continue
    if (!/^    stories:/m.test(block)) continue
    if (/^    (test|ad|spot): true/m.test(block)) continue
    if (/^    motion:/m.test(block)) continue
    if (!/^    page: true/m.test(block)) continue
    ids.push(id)
  }
  return ids
}

/**
 * Every path prerendered / listed in the sitemap (leading slash, no trailing slash except home).
 * Review guides and review tools are not here: see getHiddenRoutes.
 * @returns {string[]}
 */
export function getAllRoutes() {
  const comparisonPaths = getComparisonSlugs().map((s) => `/vs-${s}`)
  const solutionPaths = getSolutionSlugs().map((s) => `/solutions/${s}`)
  const landingPaths = getLandingPageSlugs().map((s) => `/lp/${s}`)
  const blogPaths = getBlogPostsMeta().map((p) => `/blog/${p.slug}`)
  const tutorialPaths = getTutorialPageIds().map((id) => `/tutorials/${id}`)
  const guides = getPublishedGuides()
  const publishedTools = getPublishedTools()
  // /guides and /tools join the sitemap only once something is published on them.
  const guidePaths = guides.length > 0 ? ['/guides', ...guides.map((g) => `/guides/${g.slug}`)] : []
  const toolPaths = publishedTools.length > 0 ? ['/tools', ...publishedTools.map((t) => `/tools/${t.slug}`)] : []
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
    ...tutorialPaths,
    ...blogPaths,
    ...guidePaths,
    ...toolPaths,
  ]
}

/**
 * Prerendered but kept out of the sitemap, RSS and llms.txt: the admin pages, review guides, review tools and review comparisons,
 * and the /guides and /tools indexes while nothing is published on them (they carry noindex).
 * @returns {string[]}
 */
export function getHiddenRoutes() {
  return [
    '/tutorials-test',
    '/articles-review',
    ...(getPublishedGuides().length === 0 ? ['/guides'] : []),
    ...(getPublishedTools().length === 0 ? ['/tools'] : []),
    ...getReviewGuides().map((g) => `/guides/${g.slug}`),
    ...getReviewTools().map((t) => `/tools/${t.slug}`),
    ...getReviewComparisonSlugs().map((s) => `/vs-${s}`),
  ]
}

/** Kept for older imports. Same as getHiddenRoutes() at load time. */
export const HIDDEN_ROUTES = getHiddenRoutes()
