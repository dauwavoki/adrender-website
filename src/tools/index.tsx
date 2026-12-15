import type { ComponentType } from 'react'
import { AdResizer } from './AdResizer'
import { AdSizeFinder } from './AdSizeFinder'
import { AspectRatioCalculator } from './AspectRatioCalculator'
import { CharacterCounter } from './CharacterCounter'
import { StoreAdMaker } from './StoreAdMaker'

/**
 * One React component per tool, keyed by the slug in src/data/tools.json.
 * To add a tool: write src/tools/<Name>.tsx, register it here, and add its entry to tools.json
 * (start with "review": true).
 */
export const TOOL_COMPONENTS: Record<string, ComponentType> = {
  'ad-size-finder': AdSizeFinder,
  'ad-copy-character-limits': CharacterCounter,
  'aspect-ratio-and-size-calculator': AspectRatioCalculator,
  'store-ad-maker': StoreAdMaker,
  'ad-resizer': AdResizer,
}
