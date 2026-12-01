import { CaretDown, CircleNotch, Folder, MagnifyingGlass, Play, UploadSimple, X } from '@phosphor-icons/react'
import type { SceneState } from '../engine/story'
import { BRAND, IMAGE_TEMPLATES, VIDEO_TEMPLATES, VIDEO_RESULTS } from '../showcaseData'
import { LIB_ADS } from './adslib'
import { Clip } from './screens'
import { cx } from '../../site/cx'

/**
 * The cockpit's big picker (the + tile), as in the app on Dec 2 2026.
 * Desktop: a wide panel above the cockpit. Phone: a tall sheet.
 * Search on top, then Add template · Add reference · Assets, each with its own row of sources,
 * its own search, the grid, and "N selected" with Add N at the bottom.
 */

type PickItem = { id: string; src: string; video?: string; tag?: string }

const UPLOAD_NOTE =
  'Your latest 60 uploads are kept in each of Image and Video mode; older uploads are removed automatically. Images: JPG, PNG or WebP, up to 10 MB. Videos: MP4, MOV or WebM, up to 100 MB and 30 seconds.'

const MAIN_TABS = ['Add template', 'Add reference', 'Assets'] as const
const SUB_TABS: Record<0 | 1, readonly string[]> = { 0: ['Upload', 'Saved templates', 'My Ads Library'], 1: ['Upload', 'My Ads Library'] }

/** The file the Upload media box adds while the story watches. */
const NEW_UPLOAD: Record<'image' | 'video', PickItem> = {
  image: { id: 'up-new', src: '/showcase/tpl-05.webp' },
  video: { id: 'up-new', src: VIDEO_TEMPLATES[4].src, video: VIDEO_TEMPLATES[4].video },
}

function pickItems(state: SceneState): PickItem[] {
  const video = state.mode === 'video'
  const { pkTab, pkSub, pkUp } = state.x
  if (pkTab === 2) {
    return [
      { id: 'as-logo', src: BRAND.logo, tag: 'logo' },
      { id: 'as-shoe', src: '/showcase/shoe-product.webp', tag: 'product' },
      { id: 'as-life', src: '/showcase/shoe-output.webp', tag: 'lifestyle' },
      ...BRAND.products.map((item) => ({ id: `as-${item.id}`, src: item.src, tag: 'product' })),
    ]
  }
  if (pkTab === 1) {
    if (pkSub === 1) return LIB_ADS.slice(0, 6).map((ad) => ({ id: `rl-${ad.id}`, src: ad.src }))
    const photos: PickItem[] = BRAND.products.map((item) => ({ id: `ru-${item.id}`, src: item.src }))
    return video ? [{ id: 'ru-v', src: VIDEO_TEMPLATES[2].src, video: VIDEO_TEMPLATES[2].video }, ...photos] : photos
  }
  if (pkSub === 1) return (video ? VIDEO_TEMPLATES : IMAGE_TEMPLATES).slice(0, 6).map((m) => ({ id: `ts-${m.id}`, src: m.src, video: m.video }))
  if (pkSub === 2) {
    return video
      ? VIDEO_RESULTS.map((r) => ({ id: `tl-${r.id}`, src: r.src, video: r.video }))
      : LIB_ADS.slice(0, 6).map((ad) => ({ id: `tl-${ad.id}`, src: ad.src }))
  }
  const uploads: PickItem[] = video
    ? [{ id: 'up-1', src: VIDEO_TEMPLATES[6].src, video: VIDEO_TEMPLATES[6].video }]
    : [{ id: 'up-1', src: '/showcase/tpl-07.webp' }, { id: 'up-2', src: '/showcase/shoe-template.webp' }]
  return pkUp === 2 ? [NEW_UPLOAD[state.mode], ...uploads] : uploads
}

function Search({ big = false, sc }: { big?: boolean; sc?: string }) {
  return (
    <span className={cx('scv2-pk-search', big && 'is-big')} data-sc={sc}>
      <MagnifyingGlass size={big ? 17 : 15} aria-hidden />
      <span className="sc-grow">Search</span>
      {big ? <X size={16} aria-hidden /> : null}
    </span>
  )
}

export function PickerPanel({ state, phone = false }: { state: SceneState; phone?: boolean }) {
  const { pkTab, pkSub, pkSel, pkUp } = state.x
  const items = pickItems(state)
  const subs = pkTab === 2 ? null : SUB_TABS[pkTab]
  const upload = pkTab !== 2 && pkSub === 0
  const n = pkSel.length
  return (
    <div className={cx('scv2-pk', phone ? 'cockpit sc-ph-sheet is-phone' : 'sc-pop-up')} data-sc="sc-picker">
      {phone ? (
        <>
          <span className="sc-ph-grabber" />
          <p className="sc-ph-sheet-title">Add</p>
        </>
      ) : null}
      <Search big sc="sc-pk-search" />
      <div className="scv2-pk-tabs" data-sc="sc-pk-tabs">
        {MAIN_TABS.map((name, index) => (
          <span key={name} className={cx(index === pkTab && 'is-on')} data-sc={`sc-pk-tab-${index}`}>
            {name}
          </span>
        ))}
      </div>
      {subs ? (
        <div className="scv2-pk-tabs" data-sc="sc-pk-subs">
          {subs.map((name, index) => (
            <span key={name} className={cx(index === pkSub && 'is-on')} data-sc={`sc-pk-sub-${index}`}>
              {name}
            </span>
          ))}
        </div>
      ) : (
        <div className="scv2-pk-tabs">
          <span className="scv2-pk-coll" data-sc="sc-pk-coll">
            <Folder size={15} aria-hidden />
            {BRAND.name}
            <CaretDown size={12} aria-hidden />
          </span>
        </div>
      )}
      <Search />
      <div className="scv2-pk-body" data-sc="sc-pk-body">
        {upload ? (
          <>
            <span className={cx('scv2-pk-drop', pkUp === 1 && 'is-busy')} data-sc="sc-pk-drop">
              {pkUp === 1 ? <CircleNotch size={17} className="sc-spin" aria-hidden /> : <UploadSimple size={17} aria-hidden />}
              {pkUp === 1 ? 'Uploading…' : 'Upload media'}
            </span>
            <p className="scv2-pk-note" data-sc="sc-pk-note">{UPLOAD_NOTE}</p>
          </>
        ) : null}
        <div className="scv2-pk-grid" data-sc="sc-pk-grid">
          {items.map((item) => {
            const on = pkSel.includes(item.id)
            return (
              <span key={item.id} className={cx('scv2-pk-item', on && 'is-on', item.id === 'up-new' && 'sc-pop-in')} data-sc={`sc-pk-${item.id}`}>
                <Clip src={item.src} video={item.video} play={Boolean(item.video)} warm={Boolean(item.video)} />
                {item.video ? (
                  <span className="scv2-pk-play" aria-hidden>
                    <Play size={10} weight="fill" />
                  </span>
                ) : null}
                <span className="scv2-pk-tick" aria-hidden />
                {item.tag ? <span className="scv2-pk-tag">{item.tag}</span> : null}
              </span>
            )
          })}
        </div>
      </div>
      <div className="scv2-pk-foot">
        <span>{n} selected</span>
        <span className={cx('scv2-pk-add', n > 0 && 'is-lit')} data-sc="sc-pk-add">
          Add {n}
        </span>
      </div>
    </div>
  )
}
