import { makeStory, noTag, tag, xs, type SceneState, type Script } from '../engine/story'
import { helpers } from './kit'
import { HELP_MESSAGE, HELP_SUBJECT, IDEA_MESSAGE, IDEA_NAME } from '../desktop/Support'

/**
 * Get help inside AdRender: the Support chat.
 * Desktop: the round Help button under Home and Profile opens Support. Phone: Profile tab → Help chat (full screen).
 * Get help opens a ticket (subject + message) and an AI assistant answers; Suggest a feature logs an idea.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: true, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

function typeInto(s: Script, key: 'subject' | 'message', text: string, perChar: number) {
  for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.25 : perChar, xs({ [key]: text.slice(0, i) }))
}

function helpFlow(s: Script, phone: boolean) {
  const { tap, point, press: rawPress } = helpers(s, phone)
  /** Every press also drops the tag and spotlight of the button it pressed. */
  const press = (patch: (st: SceneState) => Partial<SceneState>) => rawPress((st) => ({ ...patch(st), tag: null, focus: null }))

  // 1 · Open Support
  s.after(0.5, { caption: 1 })
  if (phone) {
    point('sc-tab-profile', 'top', `${tap} Profile in the bottom bar`, 1.6, 900)
    press(xs({ pmenu: true }))
    s.after(0.6, tag('sc-pmenu-help', 'bottom', 'Then Help chat. It opens full screen'))
    s.move(0.1, 'sc-pmenu-help', 700)
    s.after(3.0, {})
    press(xs({ pmenu: false, help: 'list' }))
  } else {
    point('sc-help-orb', 'top', 'The round Help button sits under Home and Profile', 2.4, 1000)
    press(xs({ help: 'list' }))
  }
  s.after(0.7, tag(phone ? 'sc-help-new' : 'sc-support', phone ? 'bottom' : 'left', 'Support: your tickets and ideas live here'))
  s.after(3.0, noTag)

  // 2 · Get help
  s.after(0, { caption: 2 })
  point('sc-help-new', 'bottom', `${tap} Get help to open a ticket`, 1.6, 800)
  press(xs({ help: 'help' }))
  s.after(0.4, tag('sc-help-subject', 'bottom', 'Give it a short subject, then describe what you need'))
  s.move(0.1, 'sc-help-subject', 700)
  s.after(2.6, noTag)
  typeInto(s, 'subject', HELP_SUBJECT, 0.06)
  s.move(0.2, 'sc-help-message', 600)
  typeInto(s, 'message', HELP_MESSAGE, 0.03)
  s.after(0.3, {})

  // 3 · Send, the AI answers
  s.after(0, { caption: 3 })
  point('sc-help-send', 'top', `${tap} Send`, 1.2, 700)
  press(xs({ help: 'helpT', reply: 1 }))
  s.after(0.4, tag('sc-help-typing', 'top', 'An AI support assistant answers in a few seconds'))
  s.after(2.2, xs({ reply: 2 }))
  s.after(0.5, tag('sc-help-reply', 'top', 'It tells you it is an AI. It knows the whole app: how-tos, technical help, even affiliate questions'))
  s.after(4.4, noTag)
  s.after(0.1, tag('sc-help-reply', 'top', 'Want a person? Just ask in the chat. If the AI can\'t help, it hands you to a human fast'))
  s.after(4.2, noTag)
  s.after(0.1, tag('sc-help-reply', 'top', 'You can also email info@adrender.app any time'))
  s.after(3.0, noTag)

  // 4 · Suggest a feature
  s.after(0, { caption: 4 })
  point('sc-help-back', 'right', 'Back to Support', 1.2, 800)
  press(xs({ help: 'list', subject: '', message: '', reply: 0 }))
  point('sc-help-idea', 'bottom', `${tap} Suggest a feature to share an idea`, 1.6, 800)
  press(xs({ help: 'idea' }))
  typeInto(s, 'subject', IDEA_NAME, 0.06)
  s.move(0.2, 'sc-help-message', 600)
  typeInto(s, 'message', IDEA_MESSAGE, 0.03)
  s.after(0.3, {})
  point('sc-help-send', 'top', `${tap} Send`, 1.0, 700)
  press(xs({ help: 'ideaT', reply: 1 }))
  s.after(2.0, xs({ reply: 2 }))
  s.after(0.5, tag('sc-help-reply', 'top', 'Your idea is logged. When it launches you get a message here and an email'))
  s.after(4.4, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const GETHELP_DESKTOP = makeStory((s) => helpFlow(s, false), { initial: desktopStart, stillWhen: (st) => st.x.reply === 2 })
export const GETHELP_PHONE = makeStory((s) => helpFlow(s, true), { initial: phoneStart, stillWhen: (st) => st.x.reply === 2 })

export const GETHELP_CAPTIONS = [
  'Open Support',
  'Press Get help and describe it',
  'Send it. The AI replies',
  'Suggest a feature',
] as const
