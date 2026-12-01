import { Joystick, Lightning, Resize } from '@phosphor-icons/react'
import type { Mode, SkillId } from '../engine/story'

/**
 * The live skills as the app shows them (Dec 2 2026): names, icons, the preview pictures
 * and the one-line text under each picture on the preview card.
 */
export type SkillInfo = { id: SkillId; name: string; desc: string; preview: string; Icon: typeof Lightning }

const PIC = '/showcase/skills'

export function skillsFor(mode: Mode): { render: SkillInfo[]; upscale: SkillInfo[] } {
  const video = mode === 'video'
  const kind = video ? 'video' : 'image'
  return {
    render: [
      {
        id: 'clone',
        name: 'Clone',
        desc: `Remake a winning ${kind} ad with your brand and product.`,
        preview: `${PIC}/clone-${kind}.webp`,
        Icon: Lightning,
      },
      {
        id: 'playground',
        name: 'Playground',
        desc: `Turn an idea into new ${kind} ads, no template needed.`,
        preview: `${PIC}/playground-${kind}.webp`,
        Icon: Joystick,
      },
    ],
    upscale: [
      {
        id: 'upscale',
        name: video ? 'Video Upscale' : 'Image Upscale',
        desc: `Make your ${kind} ad bigger and sharper, and keep the original.`,
        preview: `${PIC}/enlarge-${kind}.webp`,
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
