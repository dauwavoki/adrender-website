import type { ComponentType } from 'react'
import { AdCloner } from './AdCloner'
import { AdCopyWriter } from './AdCopyWriter'
import { AdCostCalculator } from './AdCostCalculator'
import { AdResizer } from './AdResizer'
import { AdSizeFinder } from './AdSizeFinder'
import { AspectRatioCalculator } from './AspectRatioCalculator'
import { BreakEvenRoas } from './BreakEvenRoas'
import { CharacterCounter } from './CharacterCounter'
import { HeadlineIdeas } from './HeadlineIdeas'
import { ImageCropper } from './ImageCropper'
import { ProductPhotoStudio } from './ProductPhotoStudio'
import { SafeZoneChecker } from './SafeZoneChecker'
import { StoreAdMaker } from './StoreAdMaker'
import { TemplateLibrary } from './TemplateLibrary'
import { UtmBuilder } from './UtmBuilder'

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
  'image-crop-for-ad-sizes': ImageCropper,
  'safe-zone-checker': SafeZoneChecker,
  'ad-cost-calculator': AdCostCalculator,
  'break-even-roas-calculator': BreakEvenRoas,
  'utm-link-builder': UtmBuilder,
  'ai-headline-ideas': HeadlineIdeas,
}
