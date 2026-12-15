import toolsMeta from './tools.json'

/**
 * Free tools. One entry per tool in tools.json (read by the build scripts as well)
 * plus one React component per tool in src/tools/index.ts, keyed by slug.
 *
 * review: true = live at /tools/<slug> but unlisted and noindex (shown on /articles-review).
 * review: false = published: in the /tools index, sitemap and llms.txt.
 */
export type ToolMeta = {
  slug: string
  title: string
  description: string
  category: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  review: boolean
  /** Optional motion graphic shown above the tool: a scene id or name from src/components/scenes. */
  scene?: string
}

export const tools: ToolMeta[] = toolsMeta as ToolMeta[]

export const publishedTools: ToolMeta[] = tools.filter((tool) => !tool.review)
export const reviewTools: ToolMeta[] = tools.filter((tool) => tool.review)

export function toolPath(slug: string): string {
  return `/tools/${slug}`
}

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return tools.find((tool) => tool.slug === slug)
}
