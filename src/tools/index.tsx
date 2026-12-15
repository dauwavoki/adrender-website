import type { ComponentType } from 'react'
import { AdCloner } from './AdCloner'
import { AdCopyWriter } from './AdCopyWriter'
import { AdResizer } from './AdResizer'
import { AdSizeFinder } from './AdSizeFinder'
import { AspectRatioCalculator } from './AspectRatioCalculator'
import { CharacterCounter } from './CharacterCounter'
import { ProductPhotoStudio } from './ProductPhotoStudio'
import { StoreAdMaker } from './StoreAdMaker'
import { TemplateLibrary } from './TemplateLibrary'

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
  'ad-cloner': AdCloner,
  'ad-template-library': TemplateLibrary,
  'product-photo-studio': ProductPhotoStudio,
  'ad-copy-writer': AdCopyWriter,
}
