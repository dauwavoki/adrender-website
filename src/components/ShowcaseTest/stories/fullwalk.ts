import { INITIAL_BP, INITIAL_EXTRA, addTemplate, bp, makeStory, noTag, setLib, tag, type BpState, type SceneState, type Script } from '../engine/story'
import { helpers } from './kit'

/**
 * Full app walkthrough, one fluid take (Mark, Dec 20 2026, redo). Browse (Image, then Video) -> the buttons on a video
 * template -> cockpit, two templates -> Brands & Campaigns (scan) -> cockpit picks the brand and product, pills fill in ->
 * Settings -> Render, ready in 2 s -> Library -> Home. No darkened background (the look classes drop the spotlight shadow).
 * One version (terse wording, dark cards).
 */

type Part = ((st: SceneState) => Partial<SceneState>) | Partial<SceneState>

const P = (patch: Partial<BpState>, extra: Partial<SceneState> = {}) => (st: SceneState): Partial<SceneState> => ({ ...bp(patch)(st), ...extra })

const start = {
  screen: 'browse' as const,
  route: 'browse' as const,
  mode: 'image' as const,
  cockpitOpen: false,
  x: { ...INITIAL_EXTRA },
  cursor: { target: { x: 760, y: 420 }, ms: 0, down: false },
}

const W = {
  image: 'Image templates. Browse over 100 million from the community. Toggle here.',
  video: 'Video is one click away.',
  save: 'Save: keeps the template in a collection.',
  track: 'Track: collects this brand’s new ads.',
  use: 'Use: starts your ad from this template. Add as many as you like.',
  cockpit: 'Templates land in the cockpit.',
  render: 'Render dozens of ads from different templates, all at once.',
  brands: 'Brands & Campaigns. Your business lives here.',
  scan: 'Scan your site URL or Shopify store URL.',
  docs: 'Upload docs for even more brand data. Load your written ad copies word for word, or render new ones in your brand voice.',
  pickBrand: 'Pick the brand you just made.',
  pickProduct: 'Then its product.',
  pills: 'Colors, logo, ad copies, audience. All from your brand, ready every time. Clone needs no prompt.',
  settings: 'Choose a tier. Only top models, picked for their skills and use cases.',
  rendering: 'Keep working while it renders. Ready ads land in your Library.',
  library: 'My Ads Library. This is where your ads live.',
  home: 'Home. Your work summary lives here.',
  light: 'And yes, we have light mode.',
}

/** Seconds to read a card. */
const readTime = (text: string) => Math.max(1.8, text.split(/\s+/).length * 0.27 + 0.6)

function walk(s: Script) {
  const T = W
  const { point: rawPoint, press: rawPress } = helpers(s, false)
  /** Every press also clears the label and spotlight of what was pressed. */
  const press = (patch: Part = {}) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  /** Light a control, label it, glide there and rest while the card is read. */
  const point = (anchor: string, side: 'top' | 'bottom' | 'left' | 'right', text: string, ms = 1000, hold = readTime(text)) =>
    rawPoint(anchor, side, text, hold, ms)
  const glide = (anchor: string, ms = 1000) => s.move(0.2, anchor, ms)
  const typeWeb = (text: string) => {
    for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : 0.07, P({ web: text.slice(0, i) }))
  }

  // ── Browse: Image, then Video ─────────────────────────────────────────────
  s.after(0.6, { hover: 'nav-image' })
  point('sc-nav-image', 'bottom', T.image, 900, 3.0)
  s.after(0, { hover: 'nav-video' })
  point('sc-nav-video', 'bottom', T.video, 500, 1.1)
  press({ mode: 'video', hover: null })
  s.after(1.0, {})

  // ── The buttons on a video template (the grid stays as it is) ─────────────
  s.after(0.1, { hover: 'v1' })
  s.after(0.4, {})
  point('sc-save-v1', 'right', T.save, 800)
  point('sc-track-v1', 'right', T.track, 600)
  point('sc-use-v1', 'right', T.use, 600)

  // ── The cockpit, two templates ────────────────────────────────────────────
  press(addTemplate('video'))
  s.after(0.6, { hover: null })
  glide('sc-dock-bar', 900)
  press({ cockpitOpen: true })
  s.after(0.7, {})
  s.after(0, tag('sc-cockpit', 'top', T.cockpit))
  s.after(readTime(T.cockpit), noTag)
  s.after(0.1, { hover: 'v2' })
  glide('sc-use-v2', 900)
  press(addTemplate('video'))
  s.after(1.0, { hover: null })

  // ── Brands & Campaigns: add a brand, scan ─────────────────────────────────
  s.after(0, { hover: 'nav-brands' })
  point('sc-nav-brands', 'bottom', T.brands, 1100)
  press({ screen: 'kit', route: null, scroll: 0, scrollMs: 0, cockpitOpen: false, hover: null, bp: { ...INITIAL_BP, on: true, last: 'p1' } })
  s.after(0.8, {})
  glide('bp-web-url', 900)
  typeWeb('yourbrand.com')
  glide('bp-web-scan', 600)
  press(P({ scan: 1 }))
  s.after(0.3, tag('bp-web', 'bottom', T.scan))
  s.after(0.8, P({ scan: 3 }))
  s.after(0.8, P({ scan: 4 }))
  s.after(2.6, P({ scan: 6 }, { tag: null }))
  // Scroll slowly down while everything fills in; stop at the end, runners last.
  s.after(0.3, { scroll: 'bp-tabs', scrollMs: 1600 })
  s.after(1.8, { scroll: 'bp-docs', scrollMs: 1800 })
  s.after(2.0, P({ docs: 1 }))
  point('bp-docs', 'top', T.docs, 700)
  s.after(0, { tag: null, focus: null })
  s.after(0.2, { scroll: 'bp-prod-p1', scrollMs: 2400 })
  s.after(2.6, {})

  // ── Back to the cockpit: brand, product, pills ────────────────────────────
  glide('sc-dock-bar', 900)
  press({ cockpitOpen: true })
  s.after(0.7, {})
  point('sc-brand-switch', 'top', T.pickBrand, 800)
  press({ pop: 'brand' })
  s.after(0.3, {})
  glide('sc-brand-row', 600)
  press({ brand: true, pop: null })
  s.after(0.5, {})
  point('sc-product-switch', 'top', T.pickProduct, 700)
  press({ pop: 'product' })
  s.after(0.3, {})
  glide('sc-product-row', 600)
  press({ product: true, pop: null })
  for (let i = 1; i <= 5; i += 1) s.after(0.4, { pills: i })
  s.after(0.3, { focus: 'sc-brand-switch' })
  s.after(0, tag('sc-brand-switch', 'top', T.pills))
  s.after(readTime(T.pills) + 0.4, { tag: null, focus: null })

  // ── Settings, Render, ready in two seconds ────────────────────────────────
  glide('sc-settings', 900)
  press({ pop: 'settings' })
  s.after(0.4, { focus: 'sc-set-mode' })
  s.after(0, tag('sc-set-mode', 'right', T.settings))
  s.after(readTime(T.settings) + 0.8, { tag: null, focus: null })
  point('sc-render', 'top', T.render, 900)
  press({ pop: null, busy: true })
  s.after(0.5, (st) => ({ busy: false, ...setLib('video', { rendering: 2, ready: 0, seen: false })(st) }))
  s.after(0.4, { focus: 'sc-flap-library' })
  s.after(0, tag('sc-flap-library', 'top', T.rendering))
  s.after(2.0, (st) => ({ ...setLib('video', { rendering: 0, ready: 2, seen: false })(st), wiggle: 'video' as const }))
  s.after(Math.max(1.5, readTime(T.rendering) - 2.0), { wiggle: null })
  glide('sc-flap-library', 900)
  press((st) => ({ screen: 'adslib', route: 'library', cockpitOpen: false, ...setLib('video', { seen: true })(st) }))

  // ── Library, then Home (the card points at the icon you click) ────────────
  s.after(0.6, { hover: 'nav-library' })
  point('sc-nav-library', 'bottom', T.library, 1000)
  s.after(0, { hover: 'nav-home' })
  point('sc-nav-home', 'bottom', T.home, 800)
  press({ screen: 'home', route: null, hover: null })
  s.after(0.8, {})

  // ── Light mode ────────────────────────────────────────────────────────────
  glide('sc-dock-bar', 900)
  press({ cockpitOpen: true })
  s.after(0.6, {})
  glide('sc-profile-orb', 900)
  press({ menu: true })
  s.after(0.5, {})
  s.after(0, { focus: 'sc-menu-appearance' })
  s.after(0, tag('sc-menu-appearance', 'left', T.light))
  glide('sc-menu-light', 800)
  s.after(readTime(T.light) + 0.3, {})
  press({ light: true })
  s.after(4.0, {})
}

export const FULLWALK_1 = makeStory((s) => walk(s), { initial: start })
export const FULLWALK_CAPTIONS = [] as const
