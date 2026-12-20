import { INITIAL_BP, INITIAL_EXTRA, addTemplate, bp, makeStory, noTag, setLib, tag, type BpState, type SceneState, type Script } from '../engine/story'
import { helpers } from './kit'

/**
 * Full app walkthrough, one fluid take (Mark, Dec 20 2026, redo). Browse (Image, then Video) -> the buttons on a video
 * template -> cockpit, two templates -> Brands & Campaigns (scan) -> cockpit picks the brand and product, pills fill in ->
 * Settings -> Render, ready in 2 s -> Library -> Home. No darkened background (the look classes drop the spotlight shadow).
 * Two versions: 1 = tersest wording; 2 = fuller sentences, and says "Clone needs no prompt" as the cockpit opens.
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

type Words = Record<'image' | 'video' | 'save' | 'track' | 'use' | 'cockpit' | 'brands' | 'scan' | 'pickBrand' | 'pickProduct' | 'pills' | 'settings' | 'rendering' | 'library' | 'home', string> & { tabs?: string }

const WORDS: Record<1 | 2, Words> = {
  1: {
    image: 'Image templates. Browse over 100 million from the community. Toggle here.',
    video: 'Video is one click away.',
    save: 'Save: keeps the template in a collection.',
    track: 'Track: collects this brand’s new ads.',
    use: 'Use: starts your ad from this template. Add as many as you like.',
    cockpit: 'The cockpit. Your templates land here.',
    brands: 'Brands & Campaigns. Your business lives here.',
    scan: 'Scan your URL, or upload docs and images. AdRender loads your ad copies word for word, or writes new ones in your brand voice. Product images, ad copies and assets (characters, props) live here.',
    pickBrand: 'Pick the brand you just made.',
    pickProduct: 'Then its product.',
    pills: 'Colors, logo, ad copies, audience. All from your brand, ready every time. Clone needs no prompt.',
    settings: 'Choose your video quality. Then Render.',
    rendering: 'Keep working while it renders. Ready ads land in your Library.',
    library: 'This is where your ads live.',
    home: 'Your work summary lives here.',
  },
  2: {
    image: 'This is the Image section. Browse over 100 million community templates, and use this button to toggle.',
    video: 'Switch to Video the same way.',
    save: 'Save keeps the template in a collection.',
    track: 'Track follows this brand and collects its new ads.',
    use: 'Use starts your new ad from this template. You can add more than one at a time.',
    cockpit: 'This is the cockpit. Templates land here. Clone needs no prompt, it works from your brand.',
    brands: 'Brands & Campaigns. Tell AdRender about your business once.',
    scan: 'Scan your brand URL, or add information by uploading docs and images. AdRender can load your ad copies verbatim, or write entirely new ones in your brand voice. Your product images, ad copies and assets (characters and props) live here.',
    pickBrand: 'Choose the brand you just made.',
    pickProduct: 'Then choose the runners.',
    pills: 'Everything came from the brand you just made, so you can reuse it every time.',
    settings: 'Choose your video quality, then press Render.',
    rendering: 'You can do more work while it renders. Once ready, it is waiting in your Library.',
    library: 'This is where your ads live.',
    home: 'And this is where your work summary lives.',
    tabs: 'These tabs match the icons at the top right.',
  },
}

const readTime = (text: string) => Math.max(2.4, text.split(/\s+/).length * 0.32 + 0.8)

function walk(s: Script, v: 1 | 2) {
  const T = WORDS[v]
  const { point: rawPoint, press: rawPress } = helpers(s, false)
  /** Every press also clears the label and spotlight of what was pressed. */
  const press = (patch: Part = {}) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  /** Light a control, label it, glide there and rest while the card is read. */
  const point = (anchor: string, side: 'top' | 'bottom' | 'left' | 'right', text: string, ms = 1100) =>
    rawPoint(anchor, side, text, readTime(text), ms)
  const glide = (anchor: string, ms = 1000) => s.move(0.2, anchor, ms)
  const typeWeb = (text: string) => {
    for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : 0.07, P({ web: text.slice(0, i) }))
  }

  // ── Browse: Image, then Video ─────────────────────────────────────────────
  s.after(0.8, { hover: 'nav-image' })
  point('sc-nav-image', 'bottom', T.image, 1200)
  s.after(0, { hover: 'nav-video' })
  point('sc-nav-video', 'bottom', T.video, 900)
  press({ mode: 'video', hover: null })
  s.after(1.4, {})

  // ── The buttons on a video template (the grid stays as it is) ─────────────
  s.after(0.1, { hover: 'v1' })
  s.after(0.5, {})
  point('sc-save-v1', 'right', T.save, 900)
  point('sc-track-v1', 'right', T.track, 700)
  point('sc-use-v1', 'right', T.use, 700)

  // ── The cockpit, two templates ────────────────────────────────────────────
  press(addTemplate('video'))
  s.after(0.6, { hover: null })
  glide('sc-dock-bar', 900)
  press({ cockpitOpen: true })
  s.after(0.7, {})
  s.after(0.1, {})
  s.after(0, tag('sc-cockpit', 'top', T.cockpit))
  s.after(readTime(T.cockpit), noTag)
  if (v === 2 && T.tabs) {
    point('sc-flap-browse', 'top', T.tabs, 800)
  }
  s.after(0.1, { hover: 'v2' })
  glide('sc-use-v2', 900)
  press(addTemplate('video'))
  s.after(1.2, { hover: null })

  // ── Brands & Campaigns: add a brand, scan ─────────────────────────────────
  s.after(0, { hover: 'nav-brands' })
  point('sc-nav-brands', 'bottom', T.brands, 1200)
  press({ screen: 'kit', route: null, scroll: 0, scrollMs: 0, cockpitOpen: false, hover: null, bp: { ...INITIAL_BP, on: true, last: 'p1' } })
  s.after(0.9, {})
  glide('bp-web-url', 1000)
  typeWeb('yourbrand.com')
  glide('bp-web-scan', 700)
  press(P({ scan: 1 }))
  s.after(0.3, tag('bp-web', 'bottom', T.scan))
  s.after(1.8, P({ scan: 3 }))
  s.after(1.8, P({ scan: 4 }))
  s.after(Math.max(0.6, readTime(T.scan) - 3.6), P({ scan: 6 }, { tag: null }))
  // Scroll to the bottom so the page is clean when the cockpit opens.
  s.after(0.6, { scroll: 'bp-prod-p1', scrollMs: 1600 })
  s.after(2.0, {})

  // ── Back to the cockpit: brand, product, pills ────────────────────────────
  glide('sc-dock-bar', 1000)
  press({ cockpitOpen: true })
  s.after(0.8, {})
  point('sc-brand-switch', 'top', T.pickBrand, 900)
  press({ pop: 'brand' })
  s.after(0.3, {})
  glide('sc-brand-row', 600)
  press({ brand: true, pop: null })
  s.after(0.6, {})
  point('sc-product-switch', 'top', T.pickProduct, 700)
  press({ pop: 'product' })
  s.after(0.3, {})
  glide('sc-product-row', 600)
  press({ product: true, pop: null })
  for (let i = 1; i <= 5; i += 1) s.after(0.4, { pills: i })
  s.after(0.3, { focus: 'sc-brand-switch' })
  s.after(0, tag('sc-brand-switch', 'top', T.pills))
  s.after(readTime(T.pills) + 0.6, { tag: null, focus: null })

  // ── Settings, Render, ready in two seconds ────────────────────────────────
  point('sc-settings', 'top', T.settings, 900)
  press({ pop: 'settings' })
  s.after(2.2, {})
  glide('sc-render', 900)
  press({ pop: null, busy: true })
  s.after(0.5, (st) => ({ busy: false, ...setLib('video', { rendering: 2, ready: 0, seen: false })(st) }))
  s.after(0.4, { focus: 'sc-flap-library' })
  s.after(0, tag('sc-flap-library', 'top', T.rendering))
  s.after(2.0, (st) => ({ ...setLib('video', { rendering: 0, ready: 2, seen: false })(st), wiggle: 'video' as const }))
  s.after(Math.max(1.5, readTime(T.rendering) - 2.0), { wiggle: null })
  glide('sc-flap-library', 900)
  press((st) => ({ screen: 'adslib', route: 'library', cockpitOpen: false, ...setLib('video', { seen: true })(st) }))

  // ── Library, then Home ────────────────────────────────────────────────────
  s.after(0.9, {})
  s.after(0, tag('sc-lb-title', 'bottom', T.library))
  s.after(readTime(T.library) + 1.2, { tag: null })
  s.after(0, { hover: 'nav-home' })
  point('sc-nav-home', 'bottom', T.home, 1100)
  press({ screen: 'home', route: null, hover: null })
  s.after(0.6, {})
  s.after(0, tag('sc-home-stats', 'bottom', T.home))
  s.after(readTime(T.home) + 1.5, { tag: null })
}

export const FULLWALK_1 = makeStory((s) => walk(s, 1), { initial: start })
export const FULLWALK_2 = makeStory((s) => walk(s, 2), { initial: start })
export const FULLWALK_CAPTIONS = [] as const
