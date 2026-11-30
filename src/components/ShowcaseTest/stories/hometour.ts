import { makeStory, noTag, tag } from '../engine/story'
import { helpers } from './kit'

/**
 * Your home page: a quick tour from the top. Uses the drawn Home as it is.
 * Desktop: quote, workspace, shortcut buttons, numbers, Keep working on, Create a brand or campaign, Tokens, Use again, Get inspired, Your plan.
 * Phone: quote, workspace, numbers, Keep working on, Create a brand or campaign, Use again, Get inspired, Tokens.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: false, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, install: 2 as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

function homeFlow(s: import('../engine/story').Script, phone: boolean) {
  const { tap, point, note, scrollTo } = helpers(s, phone)
  const down = phone ? 'bottom' : 'bottom'

  s.after(0.5, { caption: 1 })
  note('sc-home-quote', down, 'A fresh line of inspiration greets you each time you open AdRender', 3.4)

  s.after(0, { caption: 2 })
  point('sc-home-ws', down, 'Your workspace sits on top. The name of the workspace you are in shows here', 2.4)
  if (!phone) {
    s.after(0, { caption: 3 })
    point('sc-home-actions', 'bottom', 'Shortcuts to everything: Browse templates, My Ads Library, Saved templates, Brands & Campaigns, Profile', 2.8, 1100)
  }

  s.after(0, { caption: phone ? 3 : 4 })
  point('sc-home-stats', down, 'Your numbers at a glance: ads made, templates saved, brands, and ads still rendering', 2.8)

  s.after(0, { caption: phone ? 4 : 5 })
  point('sc-home-continue', phone ? 'top' : 'bottom', 'Keep working on takes you back to what you touched last', 2.6, 1000)
  point('sc-create', phone ? 'top' : 'bottom', 'Create a brand or campaign: paste your website and press Scan, or connect Shopify', 3.0, 1000)

  if (!phone) {
    s.after(0, { caption: 6 })
    point('sc-home-tokens', 'top', 'Tokens: what you can spend right now, split into plan tokens and top-up tokens', 3.0, 1000)
  }

  s.after(0, { caption: phone ? 5 : 7 })
  scrollTo('sc-use-again', 1100)
  s.after(0.9, tag('sc-use-again', 'top', 'Use again: templates you rendered recently, one tap back into Clone'))
  s.after(3.4, noTag)

  s.after(0, { caption: phone ? 6 : 8 })
  scrollTo('sc-inspired', 1100)
  s.after(0.9, tag('sc-inspired', 'top', 'Get inspired: fresh ads from brands that are winning right now'))
  s.after(3.4, noTag)

  s.after(0, { caption: phone ? 7 : 9 })
  scrollTo(phone ? 'sc-home-tokens' : 'sc-home-plan', 1100)
  s.after(0.9, tag(phone ? 'sc-home-tokens' : 'sc-home-plan', 'top', phone ? 'Your token balance sits at the bottom' : 'Your plan, your monthly allowance, and Top up when you need more tokens'))
  s.after(3.6, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
  void tap
}

export const HOMETOUR_DESKTOP = makeStory((s) => homeFlow(s, false), { initial: desktopStart, stillWhen: (st) => st.scroll !== 0 })
export const HOMETOUR_PHONE = makeStory((s) => homeFlow(s, true), { initial: phoneStart, stillWhen: (st) => st.scroll !== 0 })

export const HOMETOUR_CAPTIONS = [
  'Start at the top of your home page',
  'Check which workspace you are in',
  'Jump anywhere with the shortcut buttons',
  'Read your numbers',
  'Pick up where you left off, or start a brand',
  'See your tokens',
  'Use a recent template again',
  'Get inspired by winning ads',
  'Check your plan',
] as const

export const HOMETOUR_PHONE_CAPTIONS = [
  'Start at the top of your home page',
  'Check which workspace you are in',
  'Read your numbers',
  'Pick up where you left off, or start a brand',
  'Use a recent template again',
  'Get inspired by winning ads',
  'Check your tokens',
] as const
