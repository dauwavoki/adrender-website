import { parseGuideFile, type GuideFrontmatter } from '../lib/parseGuide'
import { absoluteSiteUrl, DEFAULT_SHARE_IMAGE } from '../lib/site'
import { blogPostPath, blogPosts } from './blog'
import { comparisonPath, comparisons, reviewComparisons } from './comparisons'
import { landingPages } from './landingPages'
import { solutionPath, solutions } from './solutions'
import { tools, toolPath } from './tools'

/** Categories, in the order the hub shows them. */
export const GUIDE_CATEGORIES = [
  'Make ads in other tools',
  'Platform and format guides',
  'Ad ops and testing',
  'Shopify',
  'Sizes',
  'Ad packs',
  'Best tools and alternatives',
] as const

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number]

export type GuideFaq = { q: string; a: string }
export type GuideStep = { name: string; text: string }

export type Guide = {
  title: string
  description: string
  category: GuideCategory
  slug: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  /** Month and year the steps and specs were last checked, e.g. "December 2026". */
  checked: string
  /** true = live at its final URL but unlisted and noindex. false = published. */
  review: boolean
  /** Writing batch (1, 2, ...). Only used to number the list on /articles-review. 0 = none. */
  batch: number
  /** Position inside the batch (1, 2, ...). Only used to number the list on /articles-review. 0 = none. */
  order: number
  faq: GuideFaq[]
  steps: GuideStep[]
  /** Site paths: /vs-canva, /guides/other-guide, /blog/some-post, /solutions/x, /lp/x, /tools/x. */
  related: string[]
  content: string
}

const rawModules = import.meta.glob('../content/guides/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function text(data: GuideFrontmatter, key: string, source: string): string {
  const value = data[key]
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Guide ${source}: "${key}" is required`)
  return value.trim()
}

function pairs(data: GuideFrontmatter, key: string, fields: [string, string], source: string): Array<Record<string, string>> {
  const value = data[key]
  if (value === undefined || (Array.isArray(value) && value.length === 0)) return []
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'object')) {
    throw new Error(`Guide ${source}: "${key}" must be a list of ${fields[0]}/${fields[1]} items`)
  }
  for (const item of value as Array<Record<string, string>>) {
    if (!item[fields[0]] || !item[fields[1]]) {
      throw new Error(`Guide ${source}: every "${key}" item needs "${fields[0]}" and "${fields[1]}"`)
    }
  }
  return value as Array<Record<string, string>>
}

function optionalNumber(data: GuideFrontmatter, key: string, source: string): number {
  const value = data[key]
  if (value === undefined) return 0
  const n = typeof value === 'string' ? Number(value) : NaN
  if (!Number.isInteger(n) || n < 1) throw new Error(`Guide ${source}: "${key}" must be a whole number, 1 or more`)
  return n
}

/** True while an ad pack still has a visual to make, or a picture line without a picture. */
function hasEmptySlot(content: string): boolean {
  if (/^```visual/m.test(content)) return true
  const blocks = content.match(/^```(?:brandkit|pair|adset|adsizes)\r?\n[\s\S]*?^```/gm) ?? []
  return blocks.some((block) =>
    block
      .split(/\r?\n/)
      .some((line) => /^(?:logo|product|template|output|ad|find):/.test(line) && !/^[a-z]+:\s*(?:https:\/\/|\/)/.test(line)),
  )
}

function parseGuide(raw: string, source: string): Guide {
  const { data, content } = parseGuideFile(raw)
  const category = text(data, 'category', source)
  if (!(GUIDE_CATEGORIES as readonly string[]).includes(category)) {
    throw new Error(`Guide ${source}: unknown category "${category}". Use one of: ${GUIDE_CATEGORIES.join(', ')}`)
  }
  if (typeof data.review !== 'boolean') throw new Error(`Guide ${source}: "review" must be true or false`)
  const date = text(data, 'date', source).slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Guide ${source}: "date" must be YYYY-MM-DD`)

  if (!data.review && hasEmptySlot(content)) {
    throw new Error(`Guide ${source}: cannot be published yet, a visual, template, finished ad or brand picture is still missing`)
  }

  const related = data.related === undefined ? [] : data.related
  if (!Array.isArray(related) || related.some((item) => typeof item !== 'string')) {
    throw new Error(`Guide ${source}: "related" must be a list of paths`)
  }

  return {
    title: text(data, 'title', source),
    description: text(data, 'description', source),
    category: category as GuideCategory,
    slug: text(data, 'slug', source),
    date,
    checked: text(data, 'checked', source),
    review: data.review,
    batch: optionalNumber(data, 'batch', source),
    order: optionalNumber(data, 'order', source),
    faq: pairs(data, 'faq', ['q', 'a'], source).map((item) => ({ q: item.q, a: item.a })),
    steps: pairs(data, 'steps', ['name', 'text'], source).map((item) => ({ name: item.name, text: item.text })),
    related: related as string[],
    content,
  }
}

const allGuides: Guide[] = Object.entries(rawModules)
  .map(([path, raw]) => parseGuide(raw, path))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

/** Guides with review: false. Only these appear in the hub, menus, related links, sitemap and llms.txt. */
export const publishedGuides: Guide[] = allGuides.filter((guide) => !guide.review)
/** Guides with review: true. Live at their URL, unlisted, noindex. Listed on /articles-review. */
export const reviewGuides: Guide[] = allGuides.filter((guide) => guide.review)

export function getGuideBySlug(slug: string): Guide | undefined {
  return allGuides.find((guide) => guide.slug === slug)
}

export function guidePath(slug: string): string {
  return `/guides/${slug}`
}

export function guidesByCategory(): Array<{ category: GuideCategory; guides: Guide[] }> {
  return GUIDE_CATEGORIES.map((category) => ({
    category,
    guides: publishedGuides.filter((guide) => guide.category === category),
  })).filter((group) => group.guides.length > 0)
}

export function formatGuideDate(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
}

export type RelatedLink = { title: string; description: string; to: string }

/**
 * Turns the `related` paths into link rows. Anything that is not published is left out
 * (review guides, review tools and review comparisons never show up in related links).
 * A path that matches nothing at all is a typo: the build stops so it is fixed before it ships.
 */
export function resolveRelated(paths: string[], from: string): RelatedLink[] {
  const rows: RelatedLink[] = []
  for (const path of paths) {
    const guide = path.startsWith('/guides/') ? allGuides.find((g) => guidePath(g.slug) === path) : undefined
    if (guide) {
      if (!guide.review) rows.push({ title: guide.title, description: guide.description, to: path })
      continue
    }
    const tool = path.startsWith('/tools/') ? tools.find((t) => toolPath(t.slug) === path) : undefined
    if (tool) {
      if (!tool.review) rows.push({ title: tool.title, description: tool.description, to: path })
      continue
    }
    const comparison = comparisons.find((c) => comparisonPath(c.slug) === path)
    if (comparison) {
      rows.push({ title: `AdRender vs ${comparison.competitor}`, description: comparison.subheadline, to: path })
      continue
    }
    if (reviewComparisons.some((c) => comparisonPath(c.slug) === path)) continue
    const solution = solutions.find((s) => solutionPath(s.slug) === path)
    if (solution) {
      rows.push({ title: solution.navLabel, description: solution.metaDescription, to: path })
      continue
    }
    const landing = landingPages.find((p) => `/lp/${p.slug}` === path)
    if (landing) {
      rows.push({ title: landing.headline, description: landing.metaDescription, to: path })
      continue
    }
    const post = blogPosts.find((p) => blogPostPath(p.slug) === path)
    if (post) {
      rows.push({ title: post.title, description: post.description, to: path })
      continue
    }
    throw new Error(`Guide "${from}": related path "${path}" matches no page`)
  }
  return rows
}

/** Adds ?src=<src> to an app link that has none yet. Same param the sign-up links already carry. */
export function withSrc(href: string, src: string): string {
  try {
    const url = new URL(href)
    if (!url.searchParams.get('src')) url.searchParams.set('src', src)
    return url.toString()
  } catch {
    return href
  }
}

/** Adds ?src=guide-<slug> to an app link that has no src yet. */
export function withGuideSrc(href: string, slug: string): string {
  return withSrc(href, `guide-${slug}`)
}

const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Article, BreadcrumbList, FAQPage (from faq) and HowTo (from steps) as separate JSON-LD documents. */
export function guideJsonLd(guide: Guide): string[] {
  const url = absoluteSiteUrl(guidePath(guide.slug))
  const docs: unknown[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      datePublished: guide.date,
      dateModified: guide.date,
      url,
      mainEntityOfPage: url,
      image: DEFAULT_SHARE_IMAGE,
      author: { '@type': 'Organization', name: 'AdRender' },
      publisher: { '@type': 'Organization', name: 'AdRender' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AdRender', item: absoluteSiteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: absoluteSiteUrl('/guides') },
        { '@type': 'ListItem', position: 3, name: guide.title, item: url },
      ],
    },
  ]
  if (guide.faq.length > 0) {
    docs.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    })
  }
  if (guide.steps.length > 0) {
    docs.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: guide.title,
      description: guide.description,
      step: guide.steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    })
  }
  return docs.map(json)
}
