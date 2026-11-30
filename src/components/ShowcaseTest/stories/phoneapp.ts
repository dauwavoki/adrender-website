import { addTemplate, makeStory, noTag, setLib, tag, type Script } from '../engine/story'

/**
 * The phone app: get it from your computer, add it to the Home Screen, then use it.
 * Labels come from the app's own code (GetPhoneAppButton, InstallAppCard) and DESIGN.md §13.
 * Desktop: Home → Get the phone app → QR pop-up. Phone: Home install card → How → steps → open it and make ads.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: true, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, install: 0 as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

const outro = (s: Script) => {
  s.after(3.2, { dim: true })
  s.after(0.6, {})
}

function desktopFlow(s: Script) {
  // 1 · Home → Get the phone app
  s.after(0.5, { caption: 1 })
  s.after(0.2, { focus: 'sc-phoneapp-btn' })
  s.after(0, tag('sc-phoneapp-btn', 'bottom', 'On your computer, open Home and press Get the phone app'))
  s.move(0.2, 'sc-phoneapp-btn', 1100)
  s.after(3.0, {})
  s.click(0.3, { modal: 'phoneapp', focus: null, tag: null })

  // 2 · The QR code
  s.after(0.9, { caption: 2 })
  s.after(0.2, { focus: 'sc-qr' })
  s.after(0, tag('sc-qr', 'right', 'Scan this code with your phone camera. It opens app.adrender.app'))
  s.move(0.3, 'sc-qr', 900)
  s.after(3.8, noTag)

  // 3 · iPhone and Android steps
  s.after(0.2, { caption: 3, focus: 'sc-qr-iphone' })
  s.after(0, tag('sc-qr-iphone', 'bottom', 'iPhone: open it in Safari, tap Share, then Add to Home Screen'))
  s.move(0.3, 'sc-qr-iphone', 800)
  s.after(3.8, {})
  s.after(0.2, { focus: 'sc-qr-android' })
  s.after(0, tag('sc-qr-android', 'bottom', 'Android: open it in Chrome, then tap Install, or use the ⋮ menu'))
  s.move(0.3, 'sc-qr-android', 800)
  s.after(3.8, {})
  s.after(0.2, { ...noTag, focus: null })
  s.move(0.3, 'sc-qr-close', 700)
  s.click(0.5, { modal: null })
  s.after(1.0, {})
  outro(s)
}

function phoneFlow(s: Script) {
  // 1 · The card on Home
  s.after(0.5, { caption: 3 })
  s.after(0.2, { focus: 'sc-install-card' })
  s.after(0, tag('sc-install-card', 'bottom', 'Open app.adrender.app in your phone browser. This card is on Home'))
  s.move(0.2, 'sc-install-card', 900)
  s.after(3.4, {})
  s.after(0.2, tag('sc-install-how', 'bottom', 'On Android you may see Install here instead of How'))
  s.move(0.2, 'sc-install-how', 700)
  s.after(3.2, {})
  s.click(0.3, { install: 1, focus: null, tag: null })

  // 2 · The steps
  s.after(0.8, { focus: 'sc-install-sheet' })
  s.after(0, tag('sc-install-sheet', 'top', 'iPhone: tap Share, then Add to Home Screen'))
  s.after(3.4, {})
  s.after(0.2, tag('sc-install-sheet', 'top', 'Keep Open as Web App on, then tap Add'))
  s.after(3.4, {})
  s.after(0.2, { ...noTag, focus: null })
  s.move(0.3, 'sc-install-card', 700)
  s.click(0.4, { install: 0 })
  s.after(1.0, {})

  // 3 · Open it from the Home Screen
  s.after(0.2, { dim: true })
  s.after(0.6, { install: 2, caption: 4 })
  s.after(0.2, { dim: false })
  s.after(0.8, { focus: 'sc-tabbar' })
  s.after(0, tag('sc-tabbar', 'top', 'It opens full screen. The bar at the bottom has Library, Saved, Browse, Brands and Profile'))
  s.after(4.2, { ...noTag, focus: null })

  // 4 · Make an ad
  s.move(0.2, 'sc-tab-browse', 650)
  s.click(0.8, { screen: 'browse', route: 'browse', scroll: 0, scrollMs: 0 })
  s.move(0.6, 'sc-use-i1', 550)
  s.click(0.7, addTemplate('image'))
  s.after(1.2, { added: null })
  s.after(0.2, { focus: 'sc-pbar' })
  s.after(0, tag('sc-pbar', 'top', 'The prompt box is the bar above it. Tap it to open'))
  s.move(0.2, 'sc-pbar', 700)
  s.after(2.8, { ...noTag, focus: null })
  s.click(0.5, { sheet: 'cockpit' })
  s.move(0.6, 'sc-pbrand', 550)
  s.click(0.7, { sheet: 'brand' })
  s.move(0.45, 'sc-brand-row', 450)
  s.click(0.6, { sheet: 'cockpit', brand: true })
  for (let i = 1; i <= 4; i += 1) s.after(0.24, { pills: i })
  s.move(0.3, 'sc-prender', 600)
  s.click(0.8, { busy: true })
  s.after(0.45, (st) => ({ busy: false, sheet: null, ...setLib('image', { rendering: 4, seen: false })(st) }))
  s.after(1.2, (st) => setLib('image', { rendering: 0, ready: 4, seen: false })(st))
  s.move(0.4, 'sc-tab-library', 700)
  s.click(1.0, (st) => ({ screen: 'library', route: 'library', ...setLib('image', { seen: true })(st) }))
  outro(s)
}

export const PHONEAPP_DESKTOP = makeStory(desktopFlow, { initial: desktopStart })
export const PHONEAPP_PHONE = makeStory(phoneFlow, { initial: phoneStart })

export const PHONEAPP_CAPTIONS = [
  'Open Home and press Get the phone app',
  'Scan the code with your phone camera',
  'Add AdRender to your Home Screen',
  'Open it and make ads',
] as const
