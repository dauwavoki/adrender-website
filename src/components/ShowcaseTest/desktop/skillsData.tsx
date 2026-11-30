import { Joystick, Lightning, Resize } from '@phosphor-icons/react'
import type { Mode, SkillId } from '../engine/story'

/**
 * The live skills and what each says in the app (names, icons and descriptions come from the skills table, Nov 30 2026).
 * The preview pictures are stand-ins from the showcase set, not the real skill pictures.
 */
export type SkillInfo = { id: SkillId; name: string; desc: string; preview: string; Icon: typeof Lightning }

const CLONE_IMAGE = 'Choose Templates, add your brand assets, get on brand ads.'
const CLONE_VIDEO =
  "Takes a template ad (from Browse Templates, Saved Templates or My Ads Library) and rebuilds it for your brand, with your logo, colours, product and ad copy. It keeps the template's layout and style, and for video, its motion, size and length."

export function skillsFor(mode: Mode): { render: SkillInfo[]; upscale: SkillInfo[] } {
  const video = mode === 'video'
  return {
    render: [
      { id: 'clone', name: 'Clone', desc: video ? CLONE_VIDEO : CLONE_IMAGE, preview: video ? '/showcase/vad-02.webp' : '/showcase/ad-03.webp', Icon: Lightning },
      {
        id: 'playground',
        name: 'Playground',
        desc: video ? 'Make a new video from a prompt. A template video is optional. Photos are optional.' : 'Create image from Prompt, with or without references.',
        preview: video ? '/showcase/vad-05.webp' : '/showcase/ad-07.webp',
        Icon: Joystick,
      },
    ],
    upscale: [
      {
        id: 'upscale',
        name: video ? 'Video Upscale' : 'Image Upscale',
        desc: video ? 'Makes the template video sharper and larger.' : 'Makes the template image sharper and larger.',
        preview: video ? '/showcase/vad-01.webp' : '/showcase/ad-10.webp',
        Icon: Resize,
      },
    ],
  }
}

export function skillInfo(mode: Mode, id: SkillId): SkillInfo {
  const { render, upscale } = skillsFor(mode)
  return [...render, ...upscale].find((item) => item.id === id) ?? render[0]
}

/** The prompt box line under each skill. Upscale has none. */
export function skillPlaceholder(id: SkillId, mode: Mode): string {
  if (id === 'playground') return mode === 'video' ? 'Describe the video you want. A template and photos are optional.' : 'Type your prompt as you wish. Prompts are auto refined to get better results.'
  if (id === 'upscale') return ''
  return 'No prompt needed. Pick your options below and press Render. Add notes here if you want.'
}
