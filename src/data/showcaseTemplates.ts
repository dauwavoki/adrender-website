/**
 * Showcase templates for the free store ad maker (/tools/store-ad-maker).
 * Mark makes these for the website; they are not the app's Browse Templates.
 * Add one entry per template: a short name, its preview image URL and its size label.
 */
export type ShowcaseTemplate = {
  id: string
  name: string
  image: string
  /** Shape shown under the preview, like "1:1" or "4:5". */
  size: string
}

export const SHOWCASE_TEMPLATES: ShowcaseTemplate[] = []

/** Free renders on the website stay off until the templates, human check and limits are live. */
export const FREE_RENDERS_OPEN = false
