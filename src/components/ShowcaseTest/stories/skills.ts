import { makeStory, noTag, tag, xs, type Script, type SceneState } from '../engine/story'
import { BRAND } from '../showcaseData'
import { helpers } from './kit'

/**
 * Skills, simply: what each one does, switching between them, and where to add your own media.
 * Skills, pictures and the one-line texts are the live ones (Dec 2 2026): Clone, Playground, Image / Video Upscale.
 * A skill or mode change plays the app's matrix text: the skill name and the grey prompt hint resolve
 * from random characters (MatrixText in desktop/matrix.tsx), so every switch here shows it.
 * Desktop: Skills menu and preview cards → switch skills → the + picker (Add template, Add reference, Assets) → video skills.
 * Phone: the Skills sheet and its pictures → switch → the + picker sheet.
 */

const desktopStart = { screen: 'home' as const, cockpitOpen: true, cursor: { target: { x: 760, y: 360 }, ms: 0, down: false } }
const phoneStart = { screen: 'home' as const, cursor: { target: { x: 200, y: 420 }, ms: 0, down: false } }

const pick = (patch: Partial<SceneState['x']>) => xs(patch)
const sel = (id: string) => xs((x) => ({ pkSel: [...x.pkSel, id] }))
const closePicker = { pkTab: 0 as const, pkSub: 0 as const, pkSel: [], pk: false }

function skillsDesktop(s: Script) {
  const { point, press, note } = helpers(s, false)

  // 1 · What each skill does
  s.after(0.5, { caption: 1 })
  point('sc-skills', 'top', 'Skills decide what the cockpit makes', 1.8, 900)
  press({ pop: 'skills', focus: null, tag: null })
  s.after(0.5, {})
  s.move(0.1, 'sc-skill-clone', 500)
  s.after(0.15, pick({ peek: 'clone' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Clone: remake a winning ad with your brand and product'))
  s.after(3.2, {})
  s.move(0.1, 'sc-skill-playground', 450)
  s.after(0.15, pick({ peek: 'playground' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Playground: start from an idea, no template needed'))
  s.after(3.2, {})
  s.move(0.1, 'sc-skill-upscale', 450)
  s.after(0.15, pick({ peek: 'upscale' }))
  s.after(0.2, tag('sc-skill-peek', 'right', 'Image Upscale: the same ad, bigger and sharper'))
  s.after(3.2, {})

  // 2 · Switch skills: the name and the prompt hint change
  s.after(0, { caption: 2 })
  s.move(0.1, 'sc-skill-playground', 450)
  press((st) => ({ ...pick({ skill: 'playground', peek: null })(st), pop: null, tag: null }))
  s.after(1.0, tag('sc-note', 'top', 'Pick one and the prompt box changes to match. Playground wants your idea'))
  s.after(3.2, noTag)
  s.move(0.1, 'sc-skills', 600)
  press({ pop: 'skills' })
  s.move(0.35, 'sc-skill-clone', 450)
  press((st) => ({ ...pick({ skill: 'clone', peek: null })(st), pop: null }))
  s.after(1.0, tag('sc-note', 'top', 'Back on Clone: no prompt needed, just a template'))
  s.after(3.0, noTag)

  // 3 · The + picker: templates, references and assets
  s.after(0, { caption: 3 })
  point('sc-add-tile', 'right', 'The + opens the picker', 1.2, 800)
  press({ pop: 'add', focus: null, tag: null })
  s.after(0.6, tag('sc-pk-tabs', 'bottom', 'Add a template, add a reference, or use your brand\'s assets'))
  s.after(3.0, {})
  s.after(0, tag('sc-pk-drop', 'bottom', 'Upload your own image or video'))
  s.move(0.1, 'sc-pk-drop', 650)
  s.after(1.0, {})
  press(pick({ pkUp: 1 }))
  s.after(1.3, pick({ pkUp: 2 }))
  s.after(0.3, tag('sc-pk-note', 'bottom', 'Your latest 60 uploads are kept in each mode'))
  s.after(3.0, noTag)
  s.move(0.1, 'sc-pk-sub-1', 600)
  press(pick({ pkSub: 1 }))
  s.after(0.4, tag('sc-pk-subs', 'bottom', 'Or pick from Saved templates and My Ads Library'))
  s.after(1.4, {})
  s.move(0.1, 'sc-pk-ts-i1', 550)
  press(sel('ts-i1'))
  s.move(0.25, 'sc-pk-ts-i2', 400)
  press(sel('ts-i2'))
  s.after(0.3, { tag: null })
  point('sc-pk-add', 'top', 'Add 2', 0.6, 650)
  press((st) => ({ ...pick(closePicker)(st), pop: null, templates: { ...st.templates, image: 2 }, added: { text: 'Template added', key: st.click }, tag: null, focus: null }))
  s.after(0.6, tag('sc-stack', 'top', 'Templates: you get new ads from each one'))
  s.after(2.8, { tag: null, added: null })

  s.move(0.1, 'sc-add-tile', 700)
  press({ pop: 'add' })
  s.move(0.3, 'sc-pk-tab-1', 600)
  press(pick({ pkTab: 1, pkSub: 0 }))
  s.after(0.4, tag('sc-pk-tab-1', 'right', 'References shape your ad: a product photo, a look you like'))
  s.after(1.6, {})
  s.move(0.1, 'sc-pk-ru-p1', 600)
  press(sel('ru-p1'))
  s.after(1.4, { tag: null })
  s.move(0.1, 'sc-pk-tab-2', 650)
  press(pick({ pkTab: 2 }))
  s.after(0.4, tag('sc-pk-coll', 'right', 'Assets: the pictures saved on your brand, with your brand first'))
  s.after(1.6, {})
  s.move(0.1, 'sc-pk-as-logo', 600)
  press(sel('as-logo'))
  s.after(1.2, { tag: null })
  s.move(0.1, 'sc-pk-add', 650)
  press((st) => ({ ...pick({ ...closePicker, refs: [BRAND.products[0].src, BRAND.logo] })(st), pop: null }))
  s.after(0.6, tag('sc-refs', 'top', 'References sit next to the templates'))
  s.after(3.0, noTag)

  // 4 · Video has its own skills
  s.after(0, { caption: 4 })
  s.move(0.1, 'sc-flap-video', 700)
  press((st) => ({ ...pick({ skill: 'clone', peek: null, refs: [] })(st), mode: 'video' as const }))
  s.after(1.0, {})
  point('sc-skills', 'top', 'Video has its own skills', 1.0, 800)
  press({ pop: 'skills', focus: null, tag: null })
  s.move(0.4, 'sc-skill-clone', 450)
  s.after(0.15, pick({ peek: 'clone' }))
  s.after(2.2, {})
  s.move(0.1, 'sc-skill-playground', 450)
  s.after(0.15, pick({ peek: 'playground' }))
  s.after(2.2, {})
  s.move(0.1, 'sc-skill-upscale', 450)
  s.after(0.15, pick({ peek: 'upscale' }))
  s.after(2.2, {})
  s.move(0.1, 'sc-skill-playground', 450)
  press((st) => ({ ...pick({ skill: 'playground', peek: null })(st), pop: null }))
  s.after(1.2, {})
  note('sc-render', 'top', 'Pick a skill, give it what it asks for, and press Render', 2.8)
  s.after(0.2, { tag: null, focus: null })
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

function skillsPhone(s: Script) {
  const { point, press } = helpers(s, true)

  // 1 · What each skill does
  s.after(0.5, { caption: 1 })
  point('sc-pbar', 'top', 'Open the cockpit', 1.2, 800)
  press({ sheet: 'cockpit', focus: null, tag: null })
  s.after(0.6, {})
  point('sc-pskills', 'bottom', 'Skills decide what the cockpit makes. Tap it', 1.6, 700)
  press((st) => ({ ...pick({ skills: true })(st), tag: null, focus: null }))
  s.after(0.6, tag('sc-pskills-sheet', 'top', 'Each skill shows a picture and one line on what it does'))
  s.after(3.0, {})
  s.move(0.1, 'sc-pskill-img-playground', 600)
  s.after(0.3, tag('sc-pskills-sheet', 'top', 'Press and hold a picture to see it bigger'))
  s.after(1.4, pick({ peek: 'playground' }))
  s.after(3.0, pick({ peek: null }))
  s.after(0.2, noTag)

  // 2 · Switch skills
  s.after(0, { caption: 2 })
  s.move(0.1, 'sc-pskill-playground', 600)
  press((st) => ({ ...pick({ skill: 'playground', skills: false })(st), tag: null }))
  s.after(1.0, tag('sc-p-note', 'bottom', 'The prompt box changes to match. Playground wants your idea'))
  s.after(3.0, noTag)
  s.move(0.1, 'sc-pskills', 600)
  press(pick({ skills: true }))
  s.move(0.35, 'sc-pskill-clone', 500)
  press((st) => ({ ...pick({ skill: 'clone', skills: false })(st) }))
  s.after(1.0, tag('sc-p-note', 'bottom', 'Back on Clone: no prompt needed'))
  s.after(2.6, noTag)

  // 3 · The + picker
  s.after(0, { caption: 3 })
  point('sc-padd', 'bottom', 'The + opens the picker', 1.2, 700)
  press((st) => ({ ...pick({ pk: true })(st), tag: null, focus: null }))
  s.after(0.6, tag('sc-pk-tabs', 'bottom', 'Add a template, add a reference, or use your brand\'s assets'))
  s.after(3.0, {})
  s.after(0, tag('sc-pk-drop', 'bottom', 'Upload your own image or video'))
  s.after(2.4, {})
  s.move(0.1, 'sc-pk-sub-1', 600)
  press(pick({ pkSub: 1 }))
  s.after(0.4, tag('sc-pk-subs', 'bottom', 'Or pick from Saved templates and My Ads Library'))
  s.after(1.2, {})
  s.move(0.1, 'sc-pk-ts-i1', 550)
  press(sel('ts-i1'))
  s.after(1.0, { tag: null })
  s.move(0.1, 'sc-pk-tab-1', 600)
  press(pick({ pkTab: 1, pkSub: 0 }))
  s.after(0.4, tag('sc-pk-tab-1', 'bottom', 'References shape your ad: a product photo, a look you like'))
  s.after(1.4, {})
  s.move(0.1, 'sc-pk-ru-p1', 550)
  press(sel('ru-p1'))
  s.after(1.2, { tag: null })
  s.move(0.1, 'sc-pk-tab-2', 600)
  press(pick({ pkTab: 2 }))
  s.after(0.4, tag('sc-pk-coll', 'bottom', 'Assets: the pictures saved on your brand'))
  s.after(2.6, { tag: null })
  s.move(0.1, 'sc-pk-add', 650)
  press((st) => ({ ...pick({ ...closePicker, refs: [BRAND.products[0].src] })(st), templates: { ...st.templates, image: 1 } }))
  s.after(0.6, tag('sc-p-refs', 'bottom', 'Your template and reference are in the cockpit'))
  s.after(3.0, noTag)
  s.after(0.4, { dim: true })
  s.after(0.6, {})
}

export const SKILLS_DESKTOP = makeStory(skillsDesktop, { initial: desktopStart })
export const SKILLS_PHONE = makeStory(skillsPhone, { initial: phoneStart })

export const SKILLS_CAPTIONS = [
  'What each skill does',
  'Switch skills: the prompt box changes to match',
  'Add templates, references and assets with +',
  'Video has its own skills',
] as const

export const SKILLS_PHONE_CAPTIONS = [
  'What each skill does',
  'Switch skills: the prompt box changes to match',
  'Add templates, references and assets with +',
] as const
