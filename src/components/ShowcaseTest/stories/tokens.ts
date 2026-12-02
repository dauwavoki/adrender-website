import { lt, makeStory, noTag, tag, type Script, type SceneState } from '../engine/story'
import { PACKS } from '../desktop/pagesData'
import { helpers } from './kit'

/**
 * How tokens work: balance, plan tokens then top-up tokens, the price you see before Render,
 * topping up, failed renders coming back, and workspaces sharing one pool with an optional cap.
 * The live "Workspaces, tokens and Teams" tutorial shows how to create a workspace and invite people; this one explains the tokens.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: false, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, install: 2 as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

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

function tokensFlow(s: Script, phone: boolean) {
  const { tap, point, note, scrollTo, press: rawPress } = helpers(s, phone)
  const press = (patch: Part) => rawPress((st) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))

  // 1 · Your balance
  s.after(0.5, { caption: 1 })
  if (phone) {
    point('sc-ph-tokens', 'bottom', 'The number at the top is your token balance. Tokens pay for every ad', 2.8, 900)
  } else {
    point('sc-home-tokens', 'top', 'Your balance: the tokens you can spend right now', 2.6, 1000)
    point('sc-token-split', 'top', 'Plan tokens refill every month. Top-up tokens never expire', 3.2, 900)
  }

  // 2 · Plan tokens go first
  s.after(0, { caption: 2 })
  if (phone) {
    scrollTo('sc-home-tokens', 1000)
    s.after(0.8, tag('sc-home-tokens', 'top', 'Your plan tokens are spent first. Top-up tokens wait until they run out'))
    s.after(4.0, noTag)
    scrollTo(0, 900)
  } else {
    note('sc-token-split', 'top', 'Your plan tokens are spent first. Top-up tokens wait until they run out', 4.0, true)
    s.after(0, { focus: null, tag: null })
  }

  // 3 · The price is shown before you render
  s.after(0.3, { caption: 3 })
  s.after(0.1, { cockpitOpen: true })
  press((st) => ({ cockpitOpen: true, templates: { ...st.templates, image: 1 }, sizes: 1, pills: 1 }))
  s.after(0.8, {})
  point(phone ? 'sc-pbar' : 'sc-price', 'top', 'The price shows before you press Render, so there are no surprises', 3.0, 1000)
  s.after(0.3, tag(phone ? 'sc-pbar' : 'sc-price', 'top', 'It changes with the quality, the resolution and how many ads you make'))
  s.after(3.6, noTag)

  // 4 · Top up
  s.after(0, { caption: 4 })
  if (phone) {
    point('sc-ph-tokens', 'bottom', `${tap} your balance to add tokens`, 1.4, 900)
    press({ modal: 'tokens' })
  } else {
    point('sc-profile-orb', 'top', 'Open your profile menu and press Top up', 1.6, 900)
    press({ menu: true })
    s.after(0.3, tag('sc-topup', 'left', 'The menu shows your plan and balance. Top up is right beside it'))
    s.move(0.2, 'sc-topup', 800)
    s.after(2.6, noTag)
    press({ menu: false, modal: 'tokens' })
  }
  s.after(0.9, tag('sc-pack-3', 'top', 'Pick a pack. Bigger packs give more tokens for your money'))
  s.move(0.2, 'sc-pack-3', 800)
  s.after(2.8, noTag)
  press({ pack: 3 })
  point('sc-add-tokens', 'top', 'Add tokens. They land in your balance straight away and never expire', 2.4, 800)
  press({ modal: null, bonus: PACKS[3].tokens })
  s.after(1.4, {})
  if (phone) {
    s.after(0.1, tag('sc-ph-tokens', 'bottom', 'Your balance is higher now'))
    s.after(2.8, noTag)
  } else {
    s.after(0.1, { cockpitOpen: false })
    s.after(0.5, (st) => ({ ...tag('sc-home-tokens', 'left', 'Your balance is higher now')(st), focus: 'sc-home-tokens' }))
    s.after(2.8, { tag: null, focus: null })
  }

  // 5 · Failed renders come back
  s.after(0, { caption: 5 })
  s.after(0.1, all({ cockpitOpen: false, screen: 'adslib', route: 'library' }, lt({ tab: 'failed' })))
  s.after(0.9, tag('sc-lb-tab-failed', 'bottom', 'If a render fails, the tokens for it are refunded automatically'))
  s.after(4.0, noTag)

  // 6 · Workspaces share one pool
  s.after(0, { caption: 6 })
  if (phone) {
    point('sc-tab-profile', 'top', `${tap} Profile, then the Workspace tab`, 1.4, 900)
    press({ screen: 'profile', ptab: 'account', team: 0, ws: 1, wsCur: 1 })
  } else {
    point('sc-profile-orb', 'top', 'Open your profile menu, then Profile & account', 1.4, 900)
    press({ menu: true })
    s.move(0.2, 'sc-menu-profile', 800)
    s.after(0.6, {})
    press({ menu: false, screen: 'profile', ptab: 'account', team: 0, ws: 1, wsCur: 1, route: null, cockpitOpen: false })
  }
  s.after(0.6, {})
  point('sc-ptab-workspace', 'bottom', 'On the Workspace tab, everyone in a workspace spends from the same token pool', 3.4, 900)
  press({ ptab: 'workspace', team: 2 })
  s.after(0.8, tag('sc-cap', 'top', 'You can cap how much of the pool each workspace can use each month'))
  s.after(3.6, noTag)
  s.move(0.1, 'sc-cap-save', 800)
  s.after(0.3, { team: 3 })
  s.after(0.4, tag('sc-cap', 'top', 'Unlimited, or a percentage of the pool'))
  s.after(3.4, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const TOKENS_DESKTOP = makeStory((s) => tokensFlow(s, false), { initial: desktopStart, stillWhen: (st) => st.team >= 3 })
export const TOKENS_PHONE = makeStory((s) => tokensFlow(s, true), { initial: phoneStart, stillWhen: (st) => st.team >= 3 })

export const TOKENS_CAPTIONS = [
  'Find your token balance',
  'Plan tokens are spent first',
  'See the price before you render',
  'Top up when you need more',
  'Failed renders are refunded',
  'Workspaces share one pool',
] as const
