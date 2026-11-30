import { lt, makeStory, noTag, setLib, tag, xs, type Script, type SceneState } from '../engine/story'
import { helpers } from './kit'

/**
 * Enlarge your ads: the Upscale icon in Ad details, then Image Upscale.
 * The icon adds the ad as the template, picks Image Upscale and opens Settings (Standard or Pro, resolution, price).
 * Image upscale: one ad per template, no sizes or variations. Standard prices 1K 1 · 2K 2 · 4K 4 tokens (Pro double).
 * The enlarged copy is a new ad that waits in Ready; the original stays.
 */

const SRC = '/showcase/ad-04.webp'

const desktopStart = { screen: 'adslib' as const, route: 'library' as const, cockpitOpen: false, cursor: { target: { x: 70, y: 40 }, ms: 0, down: false } }
const phoneStart = { screen: 'adslib' as const, route: 'library' as const, cursor: { target: { x: 60, y: 120 }, ms: 0, down: false } }

/** Several patches as one. Each one sees the result of the one before. */
const all =
  (...parts: Array<((st: SceneState) => Partial<SceneState>) | Partial<SceneState>>) =>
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

const sendToCockpit = xs({ skill: 'upscale', tpl: SRC, res: 0 })

function enlargeFlow(s: Script, phone: boolean) {
  const { tap, point, press } = helpers(s, phone)
  const side = phone ? 'top' : 'left'

  // 1 · Open the ad
  s.after(0.5, { caption: 1 })
  point('sc-lb-media-a1', phone ? 'bottom' : 'right', `${tap} a finished ad in My Ads Library to open it`, 1.8, 900)
  press(all(lt({ detail: 'a1' }), { focus: null, tag: null }))

  // 2 · The Upscale icon
  s.after(0.8, { caption: 2 })
  s.after(0.2, { hover: 'upscale', focus: 'sc-lb-d-up' })
  point('sc-lb-d-up', side, 'The Upscale icon sits next to Use', 2.4, 900)
  s.after(0.2, { hover: null })
  press(
    all(lt({ detail: null, dOpen: false }), sendToCockpit, (st) => ({
      templates: { ...st.templates, image: 1 },
      added: { text: 'Template added', key: st.click },
      cockpitOpen: true,
      pop: phone ? null : ('settings' as const),
      sheet: phone ? ('settings' as const) : st.sheet,
      focus: null,
      hover: null,
      tag: null,
    })),
  )
  s.after(0.9, tag(phone ? 'sc-psettings-done' : 'sc-skills', phone ? 'top' : 'top', 'It adds the ad as your template and picks Image Upscale for you'))
  s.after(3.8, noTag)

  // 3 · Pick how big
  s.after(0, { caption: 3 })
  if (phone) {
    s.after(0.2, tag('sc-pset-res', 'bottom', 'Pick the size to enlarge to. Each shows its token cost'))
    s.after(3.0, {})
    s.move(0.1, 'sc-pset-res-2k', 600)
    press(all(xs({ res: 1 }), noTag))
    s.after(0.9, tag('sc-pset-res', 'top', 'Standard prices: 1K is 1 token, 2K is 2, 4K is 4. Pro costs double'))
    s.after(3.6, noTag)
    s.move(0.1, 'sc-psettings-done', 600)
    press({ sheet: 'cockpit' })
  } else {
    s.after(0.2, tag('sc-set-res', 'right', 'Pick the size to enlarge to. Each shows its token cost'))
    s.after(3.0, {})
    s.move(0.1, 'sc-set-res-2k', 600)
    press(all(xs({ res: 1 }), noTag))
    s.after(0.9, tag('sc-set-res', 'right', 'Standard prices: 1K is 1 token, 2K is 2, 4K is 4. Pro costs double'))
    s.after(3.6, noTag)
    s.after(0.2, tag('sc-set-quality', 'right', 'Standard or Pro: the quality tier of the upscale'))
    s.after(2.8, noTag)
    press({ pop: null })
  }

  // 4 · Render
  s.after(0.4, { caption: 4 })
  if (!phone) {
    point('sc-saveto', 'top', 'Choose the collection the bigger copy is saved to', 1.4, 800)
    press({ pop: 'saveto', tag: null, focus: null })
    s.move(0.4, 'sc-saveto', 400)
    s.after(1.6, {})
    press({ pop: null, brand: true })
  }
  point(phone ? 'sc-prender' : 'sc-render', 'top', 'Press Render. An upscale makes one new ad from the one you opened', 2.4, 800)
  press({ busy: true, focus: null, tag: null })
  s.after(0.8, (st) => ({ busy: false, sheet: null, ...setLib('image', { rendering: 1, seen: false })(st) }))
  s.after(0.4, tag(phone ? 'sc-lb-tab-rendering' : 'sc-flap-library', 'top', 'It works in the background. Rendering shows it while it runs'))
  s.after(3.2, noTag)

  // 5 · The bigger copy waits in Ready
  s.after(0, { caption: 5 })
  s.after(0.4, (st) => ({ ...xs({ done: true })(st), ...setLib('image', { rendering: 0, ready: 1, seen: false })(st), cockpitOpen: false, ...lt({ tab: 'ready' })(st) }))
  s.after(0.7, tag('sc-lb-card-a9', phone ? 'bottom' : 'right', 'The 2K copy is a new ad in Ready. Your original stays as it is'))
  s.after(4.0, noTag)
  s.after(0.2, tag('sc-lb-card-a9', phone ? 'bottom' : 'right', 'Approve it to keep it in your Library. Videos work the same, with Video Upscale'))
  s.after(4.0, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const ENLARGE_DESKTOP = makeStory((s) => enlargeFlow(s, false), { initial: desktopStart, stillWhen: (st) => st.x.done })
export const ENLARGE_PHONE = makeStory((s) => enlargeFlow(s, true), { initial: phoneStart, stillWhen: (st) => st.x.done })

export const ENLARGE_CAPTIONS = [
  'Open the ad you want to enlarge',
  'Press the Upscale icon next to Use',
  'Pick how big to make it',
  'Press Render',
  'Find the bigger copy in Ready',
] as const
