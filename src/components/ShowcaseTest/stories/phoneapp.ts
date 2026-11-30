import { INITIAL_OS, makeStory, noTag, os, tag, type Patch, type SceneState, type Script } from '../engine/story'

/**
 * The phone app: get it onto your phone, then open it from the Home Screen.
 * Phone view: Chrome opens app.adrender.app, ⋮ menu, Install and create shortcut, the icon lands on the Home Screen, open it with no address bar.
 * Desktop view: Get the phone app → QR code → a phone slides over it and scans → the computer blurs and the same phone steps play inside the phone.
 * Chrome's menu labels come from a real Android Chrome screenshot; the Install box is Chrome's standard one.
 * The Home Screen is a clean gradient with Chrome and a few stand-in Google icons only.
 */

const merge =
  (...patches: Patch[]) =>
  (st: SceneState): Partial<SceneState> => {
    let out: Partial<SceneState> = {}
    let cur = st
    for (const p of patches) {
      const part = typeof p === 'function' ? p(cur) : p
      out = { ...out, ...part }
      cur = { ...cur, ...part }
    }
    return out
  }

const desktopStart = { screen: 'home' as const, cockpitOpen: true, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, install: 0 as const, os: { ...INITIAL_OS, at: 'launcher' as const }, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

/** Reduced motion shows the installed app, open with no address bar. */
const opened = (st: SceneState) => st.os?.at === 'app' && !st.os.splash

const outro = (s: Script) => {
  s.after(3.2, { dim: true })
  s.after(0.6, {})
}

/**
 * Chrome is open on app.adrender.app. Menu → Install and create shortcut → Install →
 * the icon lands on the Home Screen → open it, no address bar. `c` is the first caption number.
 */
function installFlow(s: Script, c: number, zoom = 0) {
  // In the desktop view the phone is small, so the camera moves in on whatever is being tapped.
  // The phone sits in the middle of the window, so each move keeps it centered and only changes how far down it looks.
  const look = (y: number) => {
    if (zoom) s.camera(0.1, { x: 640, y }, zoom, 1000)
  }
  s.after(1.2, { caption: c })
  look(260)
  s.after(0.2, tag('sc-os-menu-btn', 'bottom', 'Tap the ⋮ menu at the top right'))
  s.move(0.2, 'sc-os-menu-btn', 800)
  s.after(2.6, {})
  s.click(0.3, merge(os({ menu: 1 }), noTag))

  s.after(1.2, { caption: c + 1 })
  s.after(0.3, os({ menu: 2 }))
  look(430)
  s.after(1.0, tag('sc-os-install', 'bottom', 'Scroll down and tap Install and create shortcut. Some phones say Install app'))
  s.move(0.1, 'sc-os-install', 800)
  s.after(3.4, {})
  s.click(0.3, merge(os({ menu: 0, prompt: true }), noTag))
  look(400)
  s.after(0.9, tag('sc-os-prompt-install', 'bottom', 'Tap Install'))
  s.move(0.1, 'sc-os-prompt-install', 600)
  s.after(1.9, {})
  s.click(0.3, merge(os({ prompt: false }), noTag))

  // The icon lands on the Home Screen
  s.after(1.0, merge(os({ at: 'launcher', icon: 1, menu: 0 }), { caption: c + 2, install: 2, urlFocus: false }))
  look(300)
  s.after(1.2, tag('sc-os-icon', 'bottom', 'AdRender is now on your Home Screen, like any other app'))
  s.after(3.6, tag('sc-os-icon', 'bottom', 'On iPhone, use Safari: tap Share, then Add to Home Screen'))
  s.after(3.8, noTag)
  s.move(0.2, 'sc-os-icon', 800)
  s.after(0.9, {})
  s.click(0.3, os({ at: 'app', splash: true }))
  s.after(1.4, os({ splash: false }))

  // Open as an app: no address bar
  look(260)
  s.after(1.0, tag('sc-os-status', 'bottom', "It opens as an app now. No address bar on top"))
  s.after(4.6, noTag)
  s.after(0.8, {})
  outro(s)
}

function phoneFlow(s: Script) {
  // 1 · Open Chrome and go to app.adrender.app
  s.after(0.5, { caption: 1 })
  s.after(0.3, tag('sc-os-chrome', 'top', 'Open Chrome on your phone'))
  s.move(0.2, 'sc-os-chrome', 1000)
  s.after(2.4, {})
  s.click(0.3, merge(os({ at: 'chrome', page: 'ntp' }), noTag))
  s.after(0.9, tag('sc-os-url', 'bottom', 'Tap the address bar and type app.adrender.app'))
  s.move(0.1, 'sc-os-url', 700)
  s.click(0.9, { urlFocus: true, url: '', tag: null })
  s.type(0.5, 'app.adrender.app', 0.09)
  s.after(0.5, tag('sc-os-suggest', 'bottom', 'Tap it to open the page'))
  s.move(0.1, 'sc-os-suggest', 600)
  s.after(1.8, {})
  s.click(0.3, merge(os({ page: 'app' }), noTag, { urlFocus: false, url: '' }))
  installFlow(s, 2)
}

function desktopFlow(s: Script) {
  // 1 · Get the phone app
  s.after(0.5, { caption: 1 })
  s.after(0.2, { focus: 'sc-phoneapp-btn' })
  s.after(0, tag('sc-phoneapp-btn', 'bottom', 'On your computer, open Home and press Get the phone app'))
  s.move(0.2, 'sc-phoneapp-btn', 1100)
  s.after(3.0, {})
  s.click(0.3, { modal: 'phoneapp', focus: null, tag: null })

  // 2 · The QR code, then the phone scans it
  s.after(0.9, { caption: 2 })
  s.after(0.2, { focus: 'sc-qr' })
  s.after(0, tag('sc-qr', 'right', 'This code opens app.adrender.app'))
  s.move(0.3, 'sc-qr', 900)
  s.after(3.0, { ...noTag, focus: null })
  s.hideCursor(0.1)
  s.after(0.4, merge(os({ at: 'camera', stage: 1, lock: 0 }), { touchMode: true }))
  s.after(2.2, tag('sc-device', 'right', 'Point your phone camera at the code'))
  s.after(1.8, os({ lock: 1 }))
  s.after(0.8, tag('sc-device', 'right', 'It finds the link. Tap it'))
  s.move(0.3, 'sc-os-chip', 700)
  s.after(1.4, {})
  // 3 · Chrome opens. The computer blurs so only the phone is in focus.
  s.click(0.3, merge(os({ at: 'chrome', page: 'app', stage: 2 }), noTag))
  s.after(0.6, { modal: null })
  installFlow(s, 3, 1.45)
}

export const PHONEAPP_DESKTOP = makeStory(desktopFlow, { initial: desktopStart, stillWhen: opened })
export const PHONEAPP_PHONE = makeStory(phoneFlow, { initial: phoneStart, stillWhen: opened })

export const PHONEAPP_CAPTIONS = [
  'Press Get the phone app',
  'Scan the code with your phone camera',
  'Open the menu at the top right',
  'Tap Install and create shortcut',
  'Open AdRender from your Home Screen',
] as const

export const PHONEAPP_PHONE_CAPTIONS = [
  'Open Chrome and go to app.adrender.app',
  'Open the menu at the top right',
  'Tap Install and create shortcut',
  'Open AdRender from your Home Screen',
] as const
