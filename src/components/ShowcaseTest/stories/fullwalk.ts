import {
  INITIAL_BP,
  INITIAL_EXTRA,
  addSaved,
  addTemplate,
  bp,
  bt,
  makeStory,
  noTag,
  tag,
  xs,
  type BpState,
  type BrowseState,
  type SceneState,
  type Script,
} from '../engine/story'
import { helpers } from './kit'

/**
 * Full app walkthrough (Dec 20 2026). A quick "what AdRender does" tour, not a how-to: no settings, no filters.
 * It starts on Browse and visits each icon in the top-right row. The cockpit's own tabs mirror that row.
 *   A  Nav-led, in the order Mark gave: Browse → Image/Video → cockpit → Saved (save, add, track) → Ads Library →
 *      Brands & Campaigns → back to the cockpit with the brand filled in → Home.
 *   B  Story-led: set up the brand first, so every step after it shows the finished result. Same stops, different order.
 * Clone needs no prompt: it works from the brand and campaign. Says so on the cockpit, then again once the brand fills in.
 */

type Part = ((st: SceneState) => Partial<SceneState>) | Partial<SceneState>
const all =
  (...parts: Part[]) =>
  (st: SceneState): Partial<SceneState> => {
    let out: Partial<SceneState> = {}
    let cur = st
    for (const part of parts) {
      const patch = typeof part === 'function' ? part(cur) : part
      out = { ...out, ...patch }
      cur = { ...cur, ...patch }
    }
    return out
  }

const B = (patch: Partial<BrowseState> | ((b: BrowseState) => Partial<BrowseState>), extra: Partial<SceneState> = {}) =>
  (st: SceneState): Partial<SceneState> => ({ ...bt(patch)(st), ...extra })
const P = (patch: Partial<BpState>, extra: Partial<SceneState> = {}) =>
  (st: SceneState): Partial<SceneState> => ({ ...bp(patch)(st), ...extra })

const TRACKED = 'Sole Theory'
const x0 = { ...INITIAL_EXTRA, track: ['Run Depot', 'Thread & Co'], trackNew: 2 }
const start = {
  screen: 'browse' as const,
  route: 'browse' as const,
  mode: 'image' as const,
  cockpitOpen: false,
  x: x0,
  cursor: { target: { x: 760, y: 360 }, ms: 0, down: false },
}

function walk(s: Script, variant: 'A' | 'B') {
  const { point, press: rawPress, note } = helpers(s, false)
  /** Every press also clears the label and spotlight of what was pressed. */
  const press = (patch: Part = {}) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  let cap = 0
  const caption = () => s.after(0, { caption: (cap += 1) })
  /** Lights a nav icon with its tooltip and a label, then glides to it. */
  const nav = (id: string, text: string, hold = 2.0) => {
    s.after(0.15, { focus: `sc-nav-${id}`, hover: `nav-${id}` })
    s.after(0, tag(`sc-nav-${id}`, 'left', text))
    s.move(0.25, `sc-nav-${id}`, 1000)
    s.after(hold, {})
  }

  // ── Beats ────────────────────────────────────────────────────────────────
  const browse = () => {
    caption()
    s.after(0.6, {})
    nav('browse', 'Browse Templates: every ad starts from a template that already works')
    s.after(0.2, tag('sc-bt-grid-area', 'top', 'Thousands of winning ad templates, ready to use'))
    s.after(3.0, noTag)
    s.after(0.3, { focus: null, hover: null })
    // Image or Video
    nav('video', 'Choose Video or Image. The same Browse, for both kinds of ad', 1.2)
    press({ mode: 'video', hover: null })
    s.after(1.4, {})
    point('sc-nav-image', 'left', 'Back to Image', 0.8, 800)
    press({ mode: 'image', hover: null })
    s.after(0.5, {})
  }

  const toCockpit = () => {
    caption()
    point('sc-media-i7', 'right', 'Open a template you like', 1.0, 900)
    press(B({ detail: 'i7' }))
    s.after(0.5, {})
    point('sc-bt-d-save', 'left', 'Save it for later', 1.0, 800)
    press(B((b) => ({ saved: [...b.saved, 'i7'] })))
    s.after(0.5, {})
    point('sc-bt-d-use', 'left', 'Or use it right now', 1.0, 800)
    press((st) => ({ ...bt({ detail: null, dOpen: false })(st), ...addTemplate('image')(st), cockpitOpen: true }))
    s.after(0.9, {})
    note('sc-cockpit', 'top', 'This is the cockpit. Templates land here, and this is where you Render', 3.2, false)
    note('sc-stack', 'top', 'Your template, ready to go', 2.0)
  }

  const clone = () => {
    point('sc-skills', 'top', 'Skills decide what the cockpit makes', 1.2, 900)
    press(xs({ skill: 'clone', peek: null }))
    s.after(0.4, tag('sc-skills', 'top', 'On Clone you do not write a prompt. It works from your brand assets'))
    s.after(3.6, noTag)
  }

  const track = () => {
    caption()
    s.after(0.2, { hover: 'i2' })
    point('sc-track-i2', 'bottom', 'Like a brand? Track it. New ad templates arrive on their own', 2.2, 1000)
    press(all(xs({ trackDlg: TRACKED }), { hover: null }))
    s.after(0.5, {})
    point('sc-track-go', 'top', 'Click Track', 1.0, 800)
    press(xs((x) => ({ trackDlg: null, track: [...x.track, TRACKED] })))
    s.after(0.8, {})
  }

  const saved = () => {
    caption()
    nav('saved', 'Saved Templates: everything you save and track lives here', 1.2)
    press({ screen: 'saved', route: 'saved', cockpitOpen: false, hover: null })
    s.after(0.4, tag('sc-sv-grid', 'top', 'Add any saved template to the cockpit with one click'))
    s.after(3.0, noTag)
    s.move(0.2, 'sc-sv-card-t1', 900)
    press(addSaved('t1'))
    s.after(0.8, {})
    point('sc-sv-tracking', 'bottom', 'Tracking shows ad templates from the brands you track', 2.4, 900)
    press(xs({ svTrack: true }))
    s.after(1.2, {})
    press(xs({ svTrack: false, trackNew: 0 }))
  }

  const library = () => {
    caption()
    nav('library', 'My Ads Library: every ad you render lands here', 1.2)
    press({ screen: 'adslib', route: 'library', cockpitOpen: false, hover: null })
    s.after(0.5, tag('sc-lb-title', 'bottom', 'Your finished ads'))
    s.after(2.4, noTag)
    nav('video', 'Switch to Video and the Library switches with it', 1.0)
    press({ mode: 'video', hover: null })
    s.after(1.8, {})
    point('sc-nav-image', 'left', 'And back to Image', 0.8, 800)
    press({ mode: 'image', hover: null })
    s.after(1.2, {})
  }

  const brands = () => {
    caption()
    nav('brands', 'Brands & Campaigns: tell AdRender about your business once', 1.2)
    press({ screen: 'kit', route: null, scroll: 0, scrollMs: 0, cockpitOpen: false, bp: { ...INITIAL_BP, on: true }, hover: null })
    s.after(0.5, {})
    point('bp-web-url', 'bottom', 'Add your website', 0.8, 900)
    press(P({ web: 'yourbrand.com', scan: 1 }))
    s.after(0.3, tag('bp-web', 'bottom', 'AdRender reads it and fills in name, logo, voice, colors, audience and products'))
    s.after(1.2, P({ scan: 3 }))
    s.after(1.4, P({ scan: 5 }))
    s.after(2.6, noTag)
    s.after(0.1, P({ scan: 6 }, { scroll: 'bp-tabs', scrollMs: 900 }))
    s.after(2.2, {})
  }

  const cockpitFilled = () => {
    caption()
    point('sc-dock-bar', 'top', 'Open the cockpit', 0.8, 900)
    press({ cockpitOpen: true })
    s.after(0.6, {})
    note('sc-brand-row', 'top', 'Your brand and product are already picked', 1.8, false)
    s.after(0.2, { brand: true, product: true, pills: 1 })
    s.after(0.5, { pills: 2 })
    s.after(0.5, { pills: 3 })
    s.after(0.5, { pills: 4 })
    s.after(0.5, { pills: 5 })
    s.after(0.2, tag('sc-brand-switch', 'top', 'Colors, logo, ad copies and audience fill in by themselves'))
    s.after(3.4, noTag)
    s.after(0.2, tag('sc-note', 'top', 'On Clone there is no prompt to write. It takes everything from the brand and campaign you just made'))
    s.after(4.2, noTag)
  }

  const twoPlaces = () => {
    note('sc-flap-browse', 'top', 'These cockpit tabs and the icons at the top right open the same pages', 3.4, false)
    s.after(0.2, { focus: 'sc-nav-browse' })
    s.after(2.0, { focus: null })
    s.after(0, noTag)
  }

  const home = () => {
    caption()
    nav('home', 'Home: your summary lives here', 1.2)
    press({ screen: 'home', route: null, cockpitOpen: false, hover: null })
    s.after(0.5, tag('sc-home-stats', 'bottom', 'Your numbers, your tokens, your recent templates and your plan, all in one place'))
    s.after(4.0, noTag)
  }

  // ── Orders ──────────────────────────────────────────────────────────────
  if (variant === 'A') {
    browse()
    toCockpit()
    clone()
    track()
    saved()
    library()
    brands()
    cockpitFilled()
    twoPlaces()
    home()
  } else {
    browse()
    brands()
    cockpitFilled()
    twoPlaces()
    // Back to Browse with the cockpit already set up
    caption()
    nav('browse', 'Now find a template', 1.0)
    press({ screen: 'browse', route: 'browse', hover: null })
    s.after(0.6, {})
    toCockpit()
    track()
    saved()
    library()
    home()
  }
}

export const FULLWALK_A = makeStory((s) => walk(s, 'A'), { initial: start })
export const FULLWALK_B = makeStory((s) => walk(s, 'B'), { initial: start })

export const FULLWALK_A_CAPTIONS = [
  'Browse templates',
  'Add one to the cockpit',
  'Track brands you like',
  'Saved Templates',
  'My Ads Library',
  'Brands & Campaigns',
  'The cockpit fills in',
  'Your Home page',
] as const

export const FULLWALK_B_CAPTIONS = [
  'Browse templates',
  'Brands & Campaigns',
  'The cockpit fills in',
  'Find a template',
  'Add one to the cockpit',
  'Track brands you like',
  'Saved Templates',
  'My Ads Library',
  'Your Home page',
] as const

export { noTag }
