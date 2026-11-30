import { makeStory, noTag, setLib, tag, xs, type Script } from '../engine/story'
import { helpers } from './kit'

/**
 * How to use skills. A skill decides what the cockpit makes, and the prompt box changes to match.
 * Skills, icons and descriptions are the live ones (Clone, Playground, Image Upscale / Video Upscale).
 * Desktop: Skills menu, preview cards, pick Playground, write a prompt, render, then the video skills.
 * Phone: the Skills sheet with its pictures, press and hold to preview, pick, render.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: true, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

const PROMPT = 'Red running shoes on wet pavement at sunrise'

function typeNote(s: Script, text: string, perChar = 0.05) {
  for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : perChar, { note: text.slice(0, i) })
}

function skillsDesktop(s: Script) {
  const { point, press } = helpers(s, false)

  // 1 · The Skills button
  s.after(0.5, { caption: 1 })
  point('sc-skills', 'top', 'Skills · Clone: the skill the cockpit is using right now', 2.4, 900)
  press({ pop: 'skills', focus: null, tag: null })

  // 2 · Hover a skill: a preview card says what it does
  s.after(0.8, { caption: 2 })
  s.move(0.1, 'sc-skill-clone', 500)
  s.after(0.2, xs({ peek: 'clone' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Hover a skill to see what it does'))
  s.after(3.0, {})
  s.move(0.1, 'sc-skill-playground', 450)
  s.after(0.2, xs({ peek: 'playground' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Playground makes an image from your prompt'))
  s.after(3.0, {})
  s.move(0.1, 'sc-skill-upscale', 450)
  s.after(0.2, xs({ peek: 'upscale' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Below the thin line: Image Upscale makes a picture sharper and larger'))
  s.after(3.6, {})

  // 3 · Pick Playground: the prompt box changes
  s.after(0, { caption: 3 })
  s.move(0.1, 'sc-skill-playground', 450)
  press((st) => ({ ...xs({ skill: 'playground', peek: null })(st), pop: null, tag: null }))
  s.after(0.7, tag('sc-note', 'top', 'The prompt box changes with the skill. Playground needs your prompt, not a template'))
  s.after(3.6, {})

  // 4 · Fill in what the skill needs, then Render
  s.after(0, { caption: 4 })
  press({ tag: null })
  typeNote(s, PROMPT)
  s.after(0.4, {})
  point('sc-settings', 'top', 'Settings: pick a size', 1.0, 800)
  press({ pop: 'settings', tag: null, focus: null })
  s.move(0.4, 'sc-size-45', 500)
  press({ sizes: 1 })
  s.after(0.5, {})
  press({ pop: null })
  s.after(0.4, {})
  point('sc-price', 'top', 'The price next to Render follows the skill', 2.0, 800)
  point('sc-render', 'top', 'Render lights up once the skill has everything it needs', 1.6, 700)
  press({ busy: true, focus: null, tag: null })
  s.after(0.8, (st) => ({ busy: false, ...setLib('image', { rendering: 1, seen: false })(st) }))
  s.after(0.4, tag('sc-flap-library', 'top', 'Your ad is made and lands in My Ads Library'))
  s.after(3.0, noTag)

  // 5 · Video has its own skills
  s.after(0, { caption: 5 })
  s.move(0.1, 'sc-flap-video', 700)
  press((st) => ({ ...xs({ skill: 'clone', peek: null })(st), mode: 'video' as const, note: '', sizes: 0 }))
  s.after(0.6, {})
  point('sc-skills', 'top', 'Video has its own list of skills', 1.0, 800)
  press({ pop: 'skills', focus: null, tag: null })
  s.after(0.5, tag('sc-skills-pop', 'right', 'Clone, Playground and Video Upscale'))
  s.after(3.6, {})
  s.after(0.2, { pop: null, tag: null })
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

function skillsPhone(s: Script) {
  const { point, press } = helpers(s, true)

  // 1 · Open the cockpit, then Skills
  s.after(0.5, { caption: 1 })
  point('sc-pbar', 'top', 'Open the cockpit', 1.2, 800)
  press({ sheet: 'cockpit', focus: null, tag: null })
  s.after(0.6, {})
  point('sc-pskills', 'bottom', 'Skills · Clone: the skill in use. Tap it', 1.6, 700)
  press((st) => ({ ...xs({ skills: true })(st), tag: null, focus: null }))

  // 2 · Press and hold a picture for a preview
  s.after(0.7, { caption: 2 })
  s.move(0.1, 'sc-pskill-img-playground', 600)
  s.after(0.3, tag('sc-pskills-sheet', 'top', 'Press and hold a picture to see what the skill does'))
  s.after(2.2, xs({ peek: 'playground' }))
  s.after(3.2, {})
  s.after(0, xs({ peek: null }))
  s.after(0.3, tag('sc-pskills-sheet', 'top', 'Below the thin line: Image Upscale, sharper and larger'))
  s.after(3.4, noTag)

  // 3 · Pick a skill
  s.after(0, { caption: 3 })
  s.move(0.1, 'sc-pskill-playground', 600)
  press((st) => ({ ...xs({ skill: 'playground', skills: false })(st), tag: null }))
  s.after(0.7, tag('sc-p-note', 'bottom', 'The prompt box changes with the skill. Playground needs your prompt'))
  s.after(3.2, noTag)

  // 4 · Fill in what it needs, then Render
  s.after(0, { caption: 4 })
  typeNote(s, PROMPT)
  s.after(0.3, {})
  point('sc-psettings', 'top', 'Settings: pick a size', 1.0, 700)
  press({ sheet: 'settings', tag: null, focus: null })
  s.move(0.45, 'sc-psize-45', 450)
  press({ sizes: 1 })
  s.move(0.3, 'sc-psettings-done', 450)
  press({ sheet: 'cockpit' })
  s.after(0.4, {})
  point('sc-prender', 'top', 'Render lights up once the skill has everything it needs', 2.2, 700)
  press({ busy: true, tag: null, focus: null })
  s.after(0.9, { busy: false, sheet: null })
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const SKILLS_DESKTOP = makeStory(skillsDesktop, { initial: desktopStart })
export const SKILLS_PHONE = makeStory(skillsPhone, { initial: phoneStart })

export const SKILLS_CAPTIONS = [
  'Open the Skills menu',
  'Hover a skill to see what it does',
  'Pick a skill: the prompt box changes to match',
  'Fill in what the skill needs, then Render',
  'Image and video each have their own skills',
] as const

export const SKILLS_PHONE_CAPTIONS = [
  'Open the cockpit, then tap Skills',
  'Press and hold a picture to preview a skill',
  'Tap a skill to pick it',
  'Fill in what the skill needs, then Render',
] as const
