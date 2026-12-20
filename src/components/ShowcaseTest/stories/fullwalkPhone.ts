import { INITIAL_BP, INITIAL_EXTRA, addTemplate, bp, makeStory, noTag, setLib, tag, type BpState, type SceneState, type Script } from '../engine/story'
import { helpers } from './kit'

/**
 * Quick Walkthrough, phone version (Mark, Dec 20 2026). Same flow and wording as the desktop one (stories/fullwalk.ts),
 * on the phone app: Browse (Image, then Video) -> Track and Use on a video template -> cockpit -> Brands (scan, docs)
 * -> cockpit picks the brand, pills fill in -> Settings tiers -> Render -> Library -> Profile menu (Home, light mode).
 */

type Part = ((st: SceneState) => Partial<SceneState>) | Partial<SceneState>

const P = (patch: Partial<BpState>, extra: Partial<SceneState> = {}) => (st: SceneState): Partial<SceneState> => ({ ...bp(patch)(st), ...extra })

const start = {
  screen: 'browse' as const,
  route: 'browse' as const,
  mode: 'image' as const,
  sheet: null,
  x: { ...INITIAL_EXTRA },
  cursor: { target: { x: 200, y: 420 }, ms: 0, down: false },
}

const W = {
  image: 'Image templates. Browse over 100 million from the community. Toggle here.',
  video: 'Video is one click away.',
  track: 'Track: collects this brand’s new ads.',
  use: 'Use: starts your ad from this template. Add as many as you like.',
  cockpit: 'Templates land in the cockpit.',
  brands: 'Brands & Campaigns. Your business lives here.',
  scan: 'Scan your site URL or Shopify store URL.',
  docs: 'Upload docs for even more brand data. Load your written ad copies word for word, or render new ones in your brand voice.',
  pills: 'Colors, logo, ad copies, audience. All from your brand, ready every time. Clone needs no prompt.',
  settings: 'Choose a tier. Only top models, picked for their skills and use cases.',
  render: 'Render dozens of ads from different templates, all at once.',
  rendering: 'Keep working while it renders. Ready ads land in your Library.',
  library: 'My Ads Library. This is where your ads live.',
  home: 'Home. Your work summary lives here.',
  light: 'And yes, we have light mode.',
}

const readTime = (text: string) => Math.max(1.8, text.split(/\s+/).length * 0.27 + 0.6)

function walk(s: Script) {
  const T = W
  const { point: rawPoint, press: rawPress } = helpers(s, true)
  const press = (patch: Part = {}) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  const point = (anchor: string, side: 'top' | 'bottom' | 'left' | 'right', text: string, ms = 900, hold = readTime(text)) =>
    rawPoint(anchor, side, text, hold, ms)
  const glide = (anchor: string, ms = 800) => s.move(0.2, anchor, ms)
  const typeWeb = (text: string) => {
    for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : 0.07, P({ web: text.slice(0, i) }))
  }

  // ── Browse: Image, then Video ─────────────────────────────────────────────
  s.after(0.6, {})
  point('sc-mode-image', 'bottom', T.image, 900, 3.0)
  point('sc-mode-video', 'bottom', T.video, 500, 1.1)
  press({ mode: 'video' })
  s.after(0.9, {})

  // ── Track and Use on a video template ─────────────────────────────────────
  point('sc-track-v1', 'bottom', T.track, 700, 2.0)
  point('sc-use-v1', 'bottom', T.use, 600, readTime(T.use))

  // ── The cockpit, two templates ────────────────────────────────────────────
  press(addTemplate('video'))
  glide('sc-use-v2', 600)
  press(addTemplate('video'))
  s.after(1.4, { added: null })
  point('sc-pbar', 'top', T.cockpit, 800)
  press({ sheet: 'cockpit' })
  s.after(1.0, {})
  press({ sheet: null })
  s.after(0.5, {})

  // ── Brands & Campaigns: add a brand, scan ─────────────────────────────────
  point('sc-tab-brands', 'top', T.brands, 800)
  press({ screen: 'kitlist', route: null, scroll: 0, scrollMs: 0 })
  s.after(0.7, {})
  glide('kit-add', 700)
  press({ screen: 'kit', scroll: 0, scrollMs: 0, bp: { ...INITIAL_BP, on: true, last: 'p1' } })
  s.after(0.7, {})
  glide('bp-web-url', 800)
  typeWeb('yourbrand.com')
  glide('bp-web-scan', 600)
  press(P({ scan: 1 }))
  s.after(0.3, tag('bp-web', 'bottom', T.scan))
  s.after(0.8, P({ scan: 3 }))
  s.after(0.8, P({ scan: 4 }))
  s.after(2.6, P({ scan: 6 }, { tag: null }))

  // Scroll slowly down; stop at the Documents section, then the last product.
  s.after(0.3, { scroll: 'bp-tabs', scrollMs: 1600 })
  s.after(1.8, { scroll: 'bp-docs', scrollMs: 1800 })
  s.after(2.0, P({ docs: 1 }))
  point('bp-docs', 'top', T.docs, 700)
  s.after(0, { tag: null, focus: null })
  s.after(0.2, { scroll: 'bp-prod-p1', scrollMs: 2400 })
  s.after(2.6, {})

  // ── Back to the cockpit: brand, pills ─────────────────────────────────────
  glide('sc-tab-browse', 800)
  press({ screen: 'browse', route: 'browse', scroll: 0, scrollMs: 0 })
  s.after(0.8, {})
  glide('sc-pbar', 700)
  press({ sheet: 'cockpit' })
  s.after(0.7, {})
  glide('sc-pbrand', 700)
  press({ sheet: 'brand' })
  s.after(0.3, {})
  glide('sc-brand-row', 600)
  press({ sheet: 'cockpit', brand: true })
  for (let i = 1; i <= 4; i += 1) s.after(0.4, { pills: i })
  s.after(0.3, { focus: 'sc-pbrand' })
  s.after(0, tag('sc-pbrand', 'bottom', T.pills))
  s.after(readTime(T.pills) + 0.4, { tag: null, focus: null })

  // ── Settings, Render, ready in two seconds ────────────────────────────────
  glide('sc-psettings', 700)
  press({ sheet: 'settings' })
  s.after(0.4, { focus: 'sc-set-mode' })
  s.after(0, tag('sc-set-mode', 'top', T.settings))
  s.after(readTime(T.settings) + 0.8, { tag: null, focus: null })
  glide('sc-psettings-done', 700)
  press({ sheet: 'cockpit' })
  s.after(0.4, {})
  point('sc-prender', 'top', T.render, 800)
  press({ busy: true })
  s.after(0.5, (st) => ({ busy: false, sheet: null, ...setLib('video', { rendering: 2, ready: 0, seen: false })(st) }))
  s.after(0.4, { focus: 'sc-tab-library' })
  s.after(0, tag('sc-tab-library', 'top', T.rendering))
  s.after(2.0, (st) => setLib('video', { rendering: 0, ready: 2, seen: false })(st))
  s.after(Math.max(1.5, readTime(T.rendering) - 2.0), {})
  glide('sc-tab-library', 800)
  press((st) => ({ screen: 'library', route: 'library', mode: 'video', ...setLib('video', { seen: true })(st) }))

  // ── Library, then the profile menu: Home and light mode ───────────────────
  s.after(0.6, {})
  point('sc-tab-library', 'top', T.library, 800)
  glide('sc-tab-profile', 800)
  press((st) => ({ x: { ...st.x, pmenu: true } }))
  s.after(0.6, {})
  point('sc-pmenu-home', 'top', T.home, 700)
  s.after(0, { focus: 'sc-pmenu-appearance' })
  s.after(0, tag('sc-pmenu-appearance', 'top', T.light))
  glide('sc-pmenu-light', 700)
  s.after(readTime(T.light) + 0.3, {})
  press({ light: true })
  s.after(4.0, {})
  void noTag
}

export const FULLWALK_PHONE = makeStory((s) => walk(s), { initial: start })
