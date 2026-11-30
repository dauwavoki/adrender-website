import { bt, INITIAL_EXTRA, makeStory, noTag, sv, tag, xs, type SceneState, type Script } from '../engine/story'
import { helpers } from './kit'

/**
 * Track brands. From Mark's screenshots (Dec 1 2026) and the tracking decisions (Nov 30 2026):
 * - A brand name on a template opens that brand's page in Browse (Back, the brand's mark and name).
 * - Template cards: Save icon, Track icon, Use. Track tooltip "Track Brand"; green while tracking, tooltip "Stop tracking".
 * - "Track in collection" popup: collections list, New collection named after the brand, "Tracking N of 60 brands" (Pro),
 *   "Deleting the collection stops tracking. Newest 100 ad templates kept per brand.", Cancel / Track.
 * - Saved Templates: Tracking quick filter after the search; the collections dropdown has icon tabs All · Collections · Tracking.
 * - Checks run once a day when someone opens AdRender; new ad templates land in the brand's tracking collection.
 * Customer wording: "ad templates", "Track", "Tracking", "Stop tracking". Never "tracked".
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

const BRAND = 'Sole Theory'
const x0 = { ...INITIAL_EXTRA, track: ['Run Depot', 'Thread & Co', 'Yard Gym'], trackNew: 3 }
const desktopStart = { screen: 'browse' as const, route: 'browse' as const, mode: 'image' as const, cockpitOpen: false, x: x0, cursor: { target: { x: 640, y: 300 }, ms: 0, down: false } }
const phoneStart = { screen: 'browse' as const, route: 'browse' as const, mode: 'image' as const, x: x0, cursor: { target: { x: 200, y: 300 }, ms: 0, down: false } }

function trackFlow(s: Script, phone: boolean) {
  const { tap, point, press: rawPress } = helpers(s, phone)
  const press = (patch: Part) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  const side = 'bottom'

  // 1 · A brand name opens that brand's page
  s.after(0.5, { caption: 1 })
  if (!phone) s.after(0.2, { hover: 'brand-i2' })
  point('sc-brand-i2', 'bottom', `${tap} the brand name on any template to open that brand's page`, 2.4, 1000)
  press(all(bt({ feed: BRAND }), { hover: null }))
  s.after(0.6, tag('sc-bt-feed', 'bottom', `${BRAND}'s page: every ad template from the brand in one place`))
  s.after(3.4, noTag)

  // 2 · The Track icon
  s.after(0, { caption: 2 })
  if (!phone) s.after(0.2, { hover: 'i2' })
  s.move(0.2, 'sc-track-i2', 900)
  if (!phone) s.after(0.3, { hover: 'track-i2' })
  s.after(0.2, { focus: phone ? 'sc-track-i2' : 'sc-card-i2' })
  s.after(0, tag('sc-track-i2', side, phone ? 'The Track icon sits between Save and Use' : 'The Track icon sits between Save and Use. Its tooltip says Track Brand'))
  s.after(3.4, {})
  press(all(xs({ trackDlg: BRAND }), { hover: null }))

  // 3 · Pick the collection
  s.after(0.6, { caption: 3 })
  s.after(0.2, tag('sc-track-new', phone ? 'top' : 'right', 'A new collection named after the brand is ready. Or pick one you already have'))
  s.after(3.6, noTag)
  s.after(0.2, tag('sc-track-cap', phone ? 'top' : 'left', 'Your plan sets how many brands you can track. Deleting the collection stops tracking'))
  s.after(4.0, noTag)
  point('sc-track-go', 'top', `${tap} Track`, 1.2, 800)
  press(all(xs((x) => ({ trackDlg: null, track: [...x.track, BRAND] })), phone ? {} : { hover: 'i2' }))

  // 4 · Green means tracking is on
  s.after(0.4, { caption: 4 })
  if (!phone) s.after(0.4, { hover: 'track-i2' })
  s.after(0.3, { focus: phone ? 'sc-track-i2' : 'sc-card-i2' })
  s.after(0, tag('sc-track-i2', side, phone ? 'Green means tracking is on. Tap it again to stop tracking' : 'Green means tracking is on. The tooltip now says Stop tracking'))
  s.after(4.0, { focus: null, hover: phone ? null : 'i11' })
  s.after(0.2, tag(phone ? 'sc-track-i11' : 'sc-card-i11', phone ? 'top' : 'right', `Every template from ${BRAND} shows it green`))
  s.after(3.0, { tag: null, hover: null })
  s.after(0.2, tag('sc-bt-feed', 'bottom', 'AdRender checks the brand once a day when you open the app. New ad templates arrive by themselves'))
  s.after(4.4, noTag)

  // 5 · Find them in Saved Templates
  s.after(0, { caption: 5 })
  if (phone) {
    point('sc-tab-saved', 'top', 'They are in Saved Templates. A green dot means new ones arrived', 2.8, 900)
    press({ screen: 'saved', route: 'saved' })
  } else {
    s.move(0.2, 'sc-bt-back', 800)
    press(bt({ feed: null }))
    s.after(0.4, { hover: 'nav-saved', focus: 'sc-nav-saved' })
    s.after(0, tag('sc-nav-saved', 'left', 'They are in Saved Templates. A green dot means new ones arrived. The cockpit has a Saved Templates tab too'))
    s.move(0.2, 'sc-nav-saved', 900)
    s.after(4.0, {})
    press({ screen: 'saved', route: 'saved', hover: null })
  }

  // 6 · The Tracking quick filter
  s.after(0.6, { caption: 6 })
  point('sc-sv-tracking', 'bottom', 'Tracking shows every ad template from the brands you track. The green number is how many are new', 3.6, 900)
  press(xs({ svTrack: true }))
  s.after(0.8, tag(phone ? 'sc-sv-grid' : 'sc-sv-card-t1', phone ? 'top' : 'right', 'Only ad templates from the brands you track. Use them like any saved template'))
  s.after(3.8, noTag)
  s.move(0.1, 'sc-sv-tracking', 700)
  press(xs({ svTrack: false, trackNew: 0 }))

  // 7 · One brand's tracking collection
  s.after(0.4, { caption: 7 })
  point('sc-sv-title', 'bottom', `${tap} the collection name to open the list`, 1.6, 900)
  press(sv({ menu: true }))
  s.after(0.4, tag('sc-sv-tabs', phone ? 'bottom' : 'right', 'Three icons: everything, your collections, and the brands you track'))
  s.after(3.4, noTag)
  s.move(0.1, 'sc-sv-tab-2', 700)
  press(xs({ svTab: 2 }))
  s.after(0.5, tag('sc-sv-menu', phone ? 'bottom' : 'right', `One tracking collection per brand. ${BRAND} starts empty and fills as the brand launches new ads`))
  s.after(4.4, noTag)
  s.move(0.1, 'sc-sv-trk-rundepot', 800)
  press(all(xs({ svBrand: 'Run Depot', svTab: 0 }), sv({ menu: false })))
  s.after(0.7, tag(phone ? 'sc-sv-grid' : 'sc-sv-card-t1', phone ? 'top' : 'right', 'Each brand keeps its newest 100 ad templates. Delete the collection to stop tracking'))
  s.after(4.2, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const TRACKING_DESKTOP = makeStory((s) => trackFlow(s, false), { initial: desktopStart, stillWhen: (st) => st.x.svBrand !== null })
export const TRACKING_PHONE = makeStory((s) => trackFlow(s, true), { initial: phoneStart, stillWhen: (st) => st.x.svBrand !== null })

export const TRACKING_CAPTIONS = [
  'Click a brand name to open its page',
  'Press the Track icon',
  'Pick a collection and press Track',
  'Green means tracking is on',
  'Open Saved Templates',
  'Use the Tracking quick filter',
  'Open one brand from the list',
] as const

export const TRACKING_PHONE_CAPTIONS = [
  'Tap a brand name to open its page',
  'Tap the Track icon',
  'Pick a collection and tap Track',
  'Green means tracking is on',
  'Open Saved Templates',
  'Use the Tracking quick filter',
  'Open one brand from the list',
] as const
