/**
 * Scene state and the story builder shared by every showcase.
 * A story is a list of timed patches. The player folds every patch up to
 * "now", so any moment can be shown exactly (?showcase-t=12.5 freezes it).
 */

export type Screen = 'home' | 'brands' | 'brand' | 'browse' | 'library' | 'saved' | 'adslib' | 'profile' | 'kit' | 'kitlist'
export type ProfileTab = 'account' | 'billing' | 'workspace' | 'affiliate' | 'stats'
export type Mode = 'image' | 'video'

/** A named element (data-sc="name") or a point in app coordinates. */
export type Target = string | { x: number; y: number }

export type LibState = { rendering: number; ready: number; seen: boolean }

/** Phone bottom sheets. */
export type Sheet = 'cockpit' | 'brand' | 'settings' | null

/** Ad overlays (TikTok version only). */
export type AdCard = 'hook' | 'step' | 'cta' | null

export type SceneState = {
  screen: Screen
  mode: Mode
  /** Page scroll, by element name or 0. */
  scroll: Target | 0
  scrollMs: number
  camera: { target: Target | null; zoom: number; ms: number }
  cursor: { target: Target; ms: number; down: boolean; hidden?: boolean }
  /** Bumps on every click. The cursor draws the rings where it is. */
  click: number
  caption: number
  /** Whole-window fade at the loop seam. */
  dim: boolean
  /** Opening and closing cards drawn over the window. */
  bookend: 'intro' | 'outro' | null
  /** The AdRender website over the app (affiliates page). Number = how far it is scrolled. */
  site: number | null
  /** Ads: stop following the cursor and show the whole window. */
  wide: boolean

  // Brand creation
  /** Phone Home: the folded "Create a brand or campaign" card is open. */
  createOpen: boolean
  urlFocus: boolean
  url: string
  scanBusy: boolean
  /** 0 empty · 1 scanning · 2 name + logo · 3–7 colors · 8 voice + audience · 9–12 products · 13 done */
  brandStage: number

  // Cockpit
  cockpitOpen: boolean
  sheet: Sheet
  route: 'browse' | 'library' | 'saved' | null
  templates: { image: number; video: number }
  added: { text: string; key: number } | null
  hover: string | null
  brand: boolean
  pills: number
  pop: 'brand' | 'settings' | 'skills' | 'saveto' | 'history' | 'add' | 'product' | null
  /** Notes typed in the cockpit, and Improve prompt: 0 idle · 1 rewriting · 2 rewritten. */
  note: string
  improve: number
  /** Product picked in the cockpit. */
  product: boolean
  sizes: number
  busy: boolean
  lib: { image: LibState; video: LibState }
  /** Which mode just got news, for the one-time wiggle. */
  wiggle: Mode | null

  // Ad overlays
  ad: AdCard

  // Account pages (tutorials)
  ptab: ProfileTab
  /** Profile menu (desktop) or workspace menu (phone) is open. */
  menu: boolean
  /** The app drawn in light mode (Appearance → Light). */
  light: boolean
  modal: 'tokens' | 'workspace' | 'phoneapp' | null
  /** Phone Home install card: 0 card shown · 1 How sheet open · 2 card gone (opened from the Home Screen). */
  install: 0 | 1 | 2
  /** The phone's own screen (Android Chrome, Home Screen, installed app). null = the app fills the screen. */
  os: OsState | null
  /** Show the touch dot instead of the arrow, even in the desktop view. */
  touchMode: boolean
  /** Skills, Enlarge, Get help and Tokens tutorials. */
  x: ExtraState
  /** Affiliate: 0 empty form · 1–3 fields filled · 4 terms ticked · 5 sending · 6 received · 7 payouts · 8 dashboard. */
  aff: number
  /** Workspace: 0 Personal only · 1 Studio Team created and active. */
  ws: number
  /** Workspace page: 0 base · 1 invite link · 2 member joined · 3 token cap set. */
  team: number
  /** Add tokens: picked pack, and tokens added so far. */
  pack: number
  bonus: number
  /** Library: selected collection, ads ticked, and new-collection stage (0 none · 1 dialog · 2 made · 3 moved). */
  folder: number
  picks: number
  shelf: number
  /** Saved templates: 0 as is · 1 new template saved. */
  saved: number
  /** Ad spot scene (the creative ad). */
  spot: number
  /** Spotlight: data-sc name to light up while the rest of the window darkens. */
  focus: string | null
  /** Workspace: which one is active (0 Personal · 1 Studio Team), and which picker dropdown is open. */
  wsCur: number
  wsPick: 'home' | 'cockpit' | null
  /** Saved Templates tutorial: page state and the label tag. */
  sv: SavedState
  tag: Tag | null
  /** Ads Library tutorial: page state. */
  lt: LibTutState
  /** Brand setup tutorials (website scan, Shopify, documents, ad copy, negative words). */
  bk: KitState
  bp: BpState
  /** Browse Templates page. */
  bt: BrowseState
}

/** What is on the phone's screen when a tutorial shows the phone itself, not just the app. */
export type OsState = {
  at: 'camera' | 'launcher' | 'chrome' | 'app'
  /** Desktop view: 0 no phone · 1 phone over the QR code · 2 phone in focus, computer blurred. */
  stage: 0 | 1 | 2
  /** Camera: 0 looking · 1 locked on the code, link chip shown. */
  lock: 0 | 1
  /** Chrome: which page is open. The address bar text is the scene's url and urlFocus. */
  page: 'ntp' | 'app'
  /** Chrome ⋮ menu: 0 closed · 1 open · 2 scrolled down to Install. */
  menu: 0 | 1 | 2
  /** Chrome's "Install app?" box. */
  prompt: boolean
  /** Home Screen: 0 no AdRender icon · 1 icon popping in · 2 icon in place. */
  icon: 0 | 1 | 2
  /** The installed app's opening splash. */
  splash: boolean
}

export const INITIAL_OS: OsState = {
  at: 'launcher',
  stage: 0,
  lock: 0,
  page: 'ntp',
  menu: 0,
  prompt: false,
  icon: 0,
  splash: false,
}

export function os(patch: Partial<OsState> | ((os: OsState) => Partial<OsState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    os: { ...(s.os ?? INITIAL_OS), ...(typeof patch === 'function' ? patch(s.os ?? INITIAL_OS) : patch) },
  })
}

/** Which skill is picked in the cockpit. */
export type SkillId = 'clone' | 'playground' | 'upscale'

/** The skills, Enlarge, Get help and Tokens tutorials. */
export type ExtraState = {
  /** The skill picked in the cockpit. */
  skill: SkillId
  /** Preview card shown beside a skill in the Skills menu. */
  peek: SkillId | null
  /** Upscale Settings: target resolution, 0 1K · 1 2K · 2 4K. */
  res: 0 | 1 | 2
  /** Phone: the Skills sheet is open. */
  skills: boolean
  /** Support panel: closed · the Profile menu pointing at it (phone) · list · forms · threads. */
  help: 'off' | 'list' | 'help' | 'idea' | 'helpT' | 'ideaT'
  subject: string
  message: string
  /** Reply stage: 0 none · 1 typing dots · 2 reply shown. */
  reply: 0 | 1 | 2
  /** Phone: the Profile menu is open. */
  pmenu: boolean
  /** Tokens tutorial: the render fails and the tokens come back. 0 none · 1 rendering · 2 failed, refunded. */
  fail: 0 | 1 | 2
  /** Tokens: the balance tooltip. */
  tip: boolean
  /** The template picture sent to the cockpit from the Library (Enlarge). */
  tpl: string | null
  /** Enlarge: the 2K copy has been made and waits in Ready. */
  done: boolean
  /** Brands being tracked (each has its own tracking collection in Saved Templates). */
  track: string[]
  /** The "Track in collection" popup is open for this brand. */
  trackDlg: string | null
  /** Saved Templates: the Tracking quick filter is on. */
  svTrack: boolean
  /** Saved Templates collections dropdown: 0 All · 1 Collections · 2 Tracking. */
  svTab: 0 | 1 | 2
  /** Saved Templates: one tracking collection is open (brand name). */
  svBrand: string | null
  /** New ad templates from tracked brands not looked at yet (green number and dots). */
  trackNew: number
  /** Phone: the big picker sheet (Add template, Add reference, Assets) is open. Desktop uses pop 'add'. */
  pk: boolean
  /** Picker main tab: 0 Add template · 1 Add reference · 2 Assets. */
  pkTab: 0 | 1 | 2
  /** Picker sub tab: 0 Upload · 1 Saved templates · 2 My Ads Library (Add reference: 0 Upload · 1 My Ads Library). */
  pkSub: 0 | 1 | 2
  /** Picker: ids ticked in the grid. */
  pkSel: string[]
  /** Picker: the Upload media box is dropping a new file (0 none · 1 uploading · 2 done). */
  pkUp: 0 | 1 | 2
  /** Reference pictures in the cockpit (the REFERENCES bundle next to the templates). */
  refs: string[]
}

export const INITIAL_EXTRA: ExtraState = {
  skill: 'clone',
  peek: null,
  res: 0,
  skills: false,
  help: 'off',
  subject: '',
  message: '',
  reply: 0,
  pmenu: false,
  fail: 0,
  tip: false,
  tpl: null,
  done: false,
  track: [],
  pk: false,
  pkTab: 0,
  pkSub: 0,
  pkSel: [],
  pkUp: 0,
  refs: [],
  trackDlg: null,
  svTrack: false,
  svTab: 0,
  svBrand: null,
  trackNew: 0,
}

export function xs(patch: Partial<ExtraState> | ((x: ExtraState) => Partial<ExtraState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    x: { ...s.x, ...(typeof patch === 'function' ? patch(s.x) : patch) },
  })
}

/** Browse Templates page (search and filters). */
export type BrowseState = {
  /** 0 Newest · 1 Longest running · 2 Most relevant */
  sort: number
  active: boolean
  /** Text typed in the search box. */
  q: string
  /** Searches applied: filter words narrow the grid, add words (+word) mix more results in. */
  chips: { w: string; add: boolean }[]
  /** Recent searches row under the search box. */
  recent: boolean
  /** Open dropdown. */
  drop: 'brands' | 'niche' | 'platforms' | 'run' | 'lang' | 'sizes' | 'dur' | null
  niche: string | null
  run: string | null
  lang: string | null
  /** 0 All · 1 B2B · 2 B2C */
  market: number
  cols: number
  list: boolean
  tab: 'community' | 'brands'
  /** A brand's own feed (brand name), opened from a card or the Brands tab. */
  feed: string | null
  /** Template whose details are open, and whether Template details is expanded. */
  detail: string | null
  dOpen: boolean
  /** Templates bookmarked to Saved Templates. */
  saved: string[]
  /** Tooltip over the density buttons (cards per row). */
  tip: number
}

export const INITIAL_BROWSE: BrowseState = {
  sort: 0,
  active: false,
  q: '',
  chips: [],
  recent: false,
  drop: null,
  niche: null,
  run: null,
  lang: null,
  market: 0,
  cols: 5,
  list: false,
  tab: 'community',
  feed: null,
  detail: null,
  dOpen: false,
  saved: [],
  tip: 0,
}

export function bt(patch: Partial<BrowseState> | ((browse: BrowseState) => Partial<BrowseState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    bt: { ...s.bt, ...(typeof patch === 'function' ? patch(s.bt) : patch) },
  })
}

/** The brand page used by the ad copy, brands and campaigns, and one-product tutorials. */
/** The current brand page (Dec 2026 layout), used by the Brands & Campaigns tour. */
export type BpState = {
  /** Screen 'kit' draws this page instead of the older one. */
  on: boolean
  tab: 'brand' | 'campaign'
  /** Website scan: typed URL; 0 idle · 1 reading · 2 name + logo · 3 voice, colors, audience · 4 keywords, products · 5 waiting to confirm · 6 saved. */
  web: string
  scan: number
  /** The extra URL row from "Add more of your content via URL". */
  more: boolean
  shop: string
  /** Name typed over the scanned one (null = untouched). */
  name: string | null
  /** Field with the typing caret: name, a product id, kw, neg. */
  edit: string | null
  aud: string[]
  kw: string[]
  kwDraft: string
  neg: string[]
  negDraft: string
  /** Documents: file over the drop box, files uploaded. */
  drag: boolean
  docs: number
  /** Load ad copies: 0 idle · 1 reading · 2 preview + confirm · 3 loaded. */
  load: number
  /** Products / Assets toggle. */
  view: 'products' | 'assets'
  /** Product names changed by hand. */
  names: Record<string, string>
  /** Product added with Add product. */
  added: boolean
  /** Product whose ad copy list is open. */
  open: string | null
  /** Product rendering more ad copies right now, and products that already got a new batch. */
  rendering: string | null
  more20: string[]
  assets: number
  /** Product id shown last on the page (the full walkthrough ends on the runners). */
  last: string | null
  /** Products that got a photo with the Add tile. */
  pics: string[]
  toast: { text: string; busy: boolean; key: number } | null
}

export const INITIAL_BP: BpState = {
  on: false,
  tab: 'brand',
  web: '',
  scan: 0,
  more: false,
  shop: '',
  name: null,
  edit: null,
  aud: [],
  kw: [],
  kwDraft: '',
  neg: [],
  negDraft: '',
  drag: false,
  docs: 0,
  load: 0,
  view: 'products',
  names: {},
  added: false,
  open: null,
  rendering: null,
  more20: [],
  assets: 0,
  last: null,
  pics: [],
  toast: null,
}

export function bp(patch: Partial<BpState> | ((page: BpState) => Partial<BpState>)) {
  return (s: SceneState): Partial<SceneState> => ({ bp: { ...s.bp, ...(typeof patch === 'function' ? patch(s.bp) : patch) } })
}

export type KitState = {
  kind: 'brand' | 'campaign'
  /** Brands list filter: 0 All · 1 Brands · 2 Campaigns. */
  filter: number
  /** Brands list search text. */
  q: string
  /** Campaign cards added to the list by the one-product tutorial (0–2). */
  made: number
  /** Header name, set when the page has one. */
  name: string
  /** Website scan: typed URL, and stage 0 idle · 1 scanning · 2 name + logo · 3 voice, colors · 4–7 products 1–4 · 8 ad copy done. */
  web: string
  scan: number
  /** Shopify: typed store, and stage 0 idle · 1 connecting · 2 approve screen · 3 importing · 4 connected, building copy · 5 copy done. */
  shopDraft: string
  shop: number
  /** Documents: file being dragged over the box, files uploaded, scan 0 idle · 1 scanning · 2 done. */
  drag: boolean
  docs: number
  docScan: number
  /** Product whose Ad copy panel is open. */
  open: string | null
  /** Show only this product (campaign pages), and hide the product list until set. */
  only: string | null
  /** Bottom toast. */
  toast: { text: string; busy: boolean; key: number } | null
  /** Negative words, keywords, audience picks and their drafts. */
  neg: string[]
  negDraft: string
  kw: string[]
  kwDraft: string
  aud: string[]
  /** Import-from-URL dialog: 0 closed · 1 empty · 2 fetching · 3 ready · 4 importing. */
  imp: number
  impUrl: string
  /** Manual line typed into Hooks of the open product. */
  manual: string
  /** Page title typed in the name field. */
  nameDraft: string
}

export const INITIAL_KIT: KitState = {
  kind: 'brand',
  filter: 0,
  q: '',
  made: 0,
  name: '',
  web: '',
  scan: 0,
  shopDraft: '',
  shop: 0,
  drag: false,
  docs: 0,
  docScan: 0,
  open: null,
  only: null,
  toast: null,
  neg: [],
  negDraft: '',
  kw: [],
  kwDraft: '',
  aud: [],
  imp: 0,
  impUrl: '',
  manual: '',
  nameDraft: '',
}

export function bk(patch: Partial<KitState> | ((kit: KitState) => Partial<KitState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    bk: { ...s.bk, ...(typeof patch === 'function' ? patch(s.bk) : patch) },
  })
}

/** My Ads Library page (tutorial). */
export type LibTutState = {
  tab: 'library' | 'ready' | 'rendering' | 'failed'
  /** 0 All ads · 1 Spring launch · 2 Retargeting */
  coll: number
  menu: boolean
  q: string
  size: number
  sizeOpen: boolean
  cols: number
  starred: boolean
  /** Ready ads approved into the Library so far. */
  approved: string[]
  detail: string | null
  /** Details: Ad details section open. */
  dOpen: boolean
  sel: string[]
  move: boolean
  /** Failed tab: alerts cleared with Delete all failed, and the one whose "What was being made?" is open. */
  cleared: boolean
  made: string | null
}

export const INITIAL_LIB: LibTutState = {
  tab: 'library',
  coll: 0,
  menu: false,
  q: '',
  size: 0,
  sizeOpen: false,
  cols: 4,
  starred: false,
  approved: [],
  detail: null,
  dOpen: false,
  sel: [],
  move: false,
  cleared: false,
  made: null,
}

export function lt(patch: Partial<LibTutState> | ((lib: LibTutState) => Partial<LibTutState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    lt: { ...s.lt, ...(typeof patch === 'function' ? patch(s.lt) : patch) },
  })
}

/** Saved Templates page (tutorial). */
export type SavedState = {
  /** 0 All templates · 1 Winning hooks · 2 Summer promos */
  coll: number
  menu: boolean
  q: string
  /** 0 All sizes · 1 Portrait 4:5 */
  size: number
  sizeOpen: boolean
  /** Grid columns on desktop. */
  cols: number
  /** Label on each saved template (id -> text). */
  labels: Record<string, string>
  /** Which template's label is being edited, where, and the text typed so far. */
  editId: string | null
  editIn: 'card' | 'detail' | null
  draft: string
  starred: boolean
  /** Template whose detail panel is open. */
  detail: string | null
  sel: string[]
  move: boolean
  /** Cockpit thumbnails: spread side by side, and the one opened large. */
  stack: boolean
  preview: string | null
  /** Template ids sent to the cockpit with Use, in order. */
  used: string[]
  /** Details: Template details section open. */
  dOpen: boolean
  /** New collection dialog, and the name typed in it. */
  newDlg: boolean
  collName: string
}

/** A label tag pinned next to something on screen. */
export type Tag = { anchor: string; side: 'left' | 'right' | 'top' | 'bottom'; text: string; key: number }

export const INITIAL_SAVED: SavedState = {
  coll: 0,
  menu: false,
  q: '',
  size: 0,
  sizeOpen: false,
  cols: 4,
  labels: { i1: 'Hook test', i2: 'Best performer' },
  editId: null,
  editIn: null,
  draft: '',
  starred: false,
  detail: null,
  sel: [],
  move: false,
  stack: false,
  preview: null,
  used: [],
  dOpen: false,
  newDlg: false,
  collName: '',
}

export function sv(patch: Partial<SavedState> | ((saved: SavedState) => Partial<SavedState>)) {
  return (s: SceneState): Partial<SceneState> => ({
    sv: { ...s.sv, ...(typeof patch === 'function' ? patch(s.sv) : patch) },
  })
}

export function tag(anchor: string, side: Tag['side'], text: string) {
  return (s: SceneState): Partial<SceneState> => ({ tag: { anchor, side, text, key: (s.tag?.key ?? 0) + 1 } })
}

export const noTag: Partial<SceneState> = { tag: null }

/** Send a saved template to the cockpit (Use). */
export function addSaved(id: string) {
  return (s: SceneState): Partial<SceneState> => {
    const used = s.sv.used.includes(id) ? s.sv.used : [...s.sv.used, id]
    return {
      sv: { ...s.sv, used },
      templates: { ...s.templates, image: used.length },
      added: { text: 'Template added', key: s.click },
    }
  }
}

export const INITIAL: SceneState = {
  screen: 'home',
  mode: 'image',
  scroll: 0,
  scrollMs: 0,
  camera: { target: null, zoom: 1, ms: 0 },
  cursor: { target: { x: 700, y: 330 }, ms: 0, down: false },
  click: 0,
  caption: 0,
  dim: false,
  bookend: null,
  site: null,
  wide: false,
  createOpen: false,
  urlFocus: false,
  url: '',
  scanBusy: false,
  brandStage: 0,
  cockpitOpen: true,
  sheet: null,
  route: null,
  templates: { image: 0, video: 0 },
  added: null,
  hover: null,
  brand: false,
  pills: 0,
  light: false,
  pop: null,
  note: '',
  improve: 0,
  product: false,
  sizes: 0,
  busy: false,
  lib: {
    image: { rendering: 0, ready: 0, seen: true },
    video: { rendering: 0, ready: 0, seen: true },
  },
  wiggle: null,
  ad: null,
  ptab: 'account',
  menu: false,
  modal: null,
  install: 0,
  os: null,
  touchMode: false,
  x: INITIAL_EXTRA,
  aff: 0,
  ws: 0,
  team: 0,
  pack: 2,
  bonus: 0,
  folder: 0,
  picks: 0,
  shelf: 0,
  saved: 0,
  spot: 0,
  focus: null,
  wsCur: 0,
  wsPick: null,
  sv: INITIAL_SAVED,
  lt: INITIAL_LIB,
  bk: INITIAL_KIT,
  bp: INITIAL_BP,
  bt: INITIAL_BROWSE,
  tag: null,
}

export type Patch = Partial<SceneState> | ((state: SceneState) => Partial<SceneState>)
export type Step = { at: number; patch: Patch }

export type Story = {
  steps: Step[]
  initial: SceneState
  /** Loop length in seconds. */
  duration: number
  /** Frame shown to visitors who prefer reduced motion. */
  stillAt: number
  stateAt: (t: number) => SceneState
}

/** Builds a story. Times are seconds from the previous step; a negative wait schedules ahead. */
export class Script {
  clock = 0
  steps: Step[] = []
  /** Slows cursor moves: each move takes `pace` times longer, and the story waits for it. */
  pace = 1

  after(seconds: number, patch: Patch) {
    this.clock += seconds
    this.steps.push({ at: Math.round(this.clock * 1000) / 1000, patch })
  }

  move(seconds: number, target: Target, ms: number) {
    const slow = Math.round(ms * this.pace)
    this.after(seconds, (s) => ({ cursor: { ...s.cursor, target, ms: slow, hidden: false } }))
    // The story waits the extra time so clicks still land after the cursor arrives.
    if (seconds >= 0 && slow > ms) this.clock += (slow - ms) / 1000
  }

  /** Press, then release 120ms later. The rings start on press. */
  click(seconds: number, patch: Patch = {}) {
    this.after(seconds, (s) => ({ cursor: { ...s.cursor, down: true }, click: s.click + 1 }))
    this.after(0.12, (s) => ({ cursor: { ...s.cursor, down: false }, ...(typeof patch === 'function' ? patch(s) : patch) }))
  }

  camera(seconds: number, target: Target | null, zoom: number, ms: number) {
    this.after(seconds, { camera: { target, zoom, ms } })
  }

  type(seconds: number, text: string, perChar: number) {
    for (let i = 1; i <= text.length; i += 1) {
      this.after(i === 1 ? seconds : perChar, { url: text.slice(0, i) })
    }
  }

  hideCursor(seconds: number) {
    this.after(seconds, (s) => ({ cursor: { ...s.cursor, hidden: true } }))
  }
}

export function addTemplate(mode: Mode) {
  return (s: SceneState): Partial<SceneState> => {
    const count = s.templates[mode] + 1
    return {
      templates: { ...s.templates, [mode]: count },
      added: { text: 'Template added', key: s.click },
    }
  }
}

export function setLib(mode: Mode, next: Partial<LibState>) {
  return (s: SceneState): Partial<SceneState> => ({ lib: { ...s.lib, [mode]: { ...s.lib[mode], ...next } } })
}

export function fold(initial: SceneState, steps: Step[], t: number): SceneState {
  let state = initial
  for (const step of steps) {
    if (step.at > t) break
    const patch = typeof step.patch === 'function' ? step.patch(state) : step.patch
    state = { ...state, ...patch }
  }
  return state
}

/**
 * Make a story. `stillWhen` picks the reduced-motion frame: the first step
 * where it is true, plus 1.5 seconds.
 */
export function makeStory(
  build: (script: Script) => void,
  options: { initial?: Partial<SceneState>; stillWhen?: (state: SceneState) => boolean } = {},
): Story {
  const script = new Script()
  build(script)
  const initial = { ...INITIAL, ...options.initial }
  // A negative wait schedules a step ahead of later ones, so order by time (stable).
  const steps = [...script.steps].sort((a, b) => a.at - b.at)
  const stateAt = (t: number) => fold(initial, steps, t)
  const when = options.stillWhen
  const still = when ? steps.find((step) => when(stateAt(step.at))) : undefined
  return {
    steps,
    initial,
    duration: Math.max(script.clock, steps[steps.length - 1]?.at ?? 0),
    stillAt: still ? still.at + 1.5 : 0,
    stateAt,
  }
}

/** Seconds the opening and closing cards stay up. */
export const BOOKEND_IN = 3.4
export const BOOKEND_OUT = 4.2

/** Adds an opening card (what this is about) and a closing card (thanks, logo, link). */
export function withBookends(story: Story): Story {
  const shifted = story.steps.map((step) => ({ at: Math.round((step.at + BOOKEND_IN) * 1000) / 1000, patch: step.patch }))
  const end = story.duration + BOOKEND_IN
  const steps: Step[] = [
    { at: 0, patch: { bookend: 'intro' } },
    { at: BOOKEND_IN - 0.45, patch: { bookend: null } },
    ...shifted,
    { at: end + 0.2, patch: { bookend: 'outro', tag: null, focus: null } },
    { at: end + BOOKEND_OUT, patch: {} },
  ]
  const stateAt = (t: number) => fold(story.initial, steps, t)
  return {
    steps,
    initial: story.initial,
    duration: end + BOOKEND_OUT,
    stillAt: story.stillAt ? story.stillAt + BOOKEND_IN : 0,
    stateAt,
  }
}
