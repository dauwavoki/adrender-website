import { INITIAL_BP, bk, bp, makeStory, noTag, tag, type BpState, type SceneState, type Script, type Tag } from '../engine/story'
import { DOC_LOADED, DOC_NEW } from '../desktop/brandPage'
import { helpers } from './kit'

/**
 * Brands & Campaigns: the full tour, drawn from Mark's Dec 1 2026 screenshots and his ad-copies notes.
 * List filter and search → Add → Scan your website (with confirm) → Add more of your content via URL → Shopify →
 * Brand info / Campaign info → name, voice, logo → colors, keywords, negative words → targets → documents (Load ad copies
 * with preview and confirm, Render new ad copies) → products (rename, add, delete, ad copy, Render More) → Assets.
 */

const P =
  (patch: Partial<BpState> | ((page: BpState) => Partial<BpState>), extra: Partial<SceneState> = {}) =>
  (st: SceneState): Partial<SceneState> => ({ ...bp(patch)(st), ...extra })

const toast = (text: string) => P((page) => ({ toast: { text, busy: false, key: (page.toast?.key ?? 0) + 1 } }))

function typeInto(s: Script, key: 'web' | 'shop' | 'kwDraft' | 'negDraft' | 'name', text: string, perChar: number) {
  for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : perChar, P({ [key]: text.slice(0, i) } as Partial<BpState>))
}

function typeProduct(s: Script, id: string, text: string, perChar: number) {
  for (let i = 1; i <= text.length; i += 1) s.after(i === 1 ? 0.2 : perChar, P((page) => ({ names: { ...page.names, [id]: text.slice(0, i) } })))
}

const start = (phone: boolean) => ({
  screen: 'kitlist' as const,
  bp: { ...INITIAL_BP, on: true },
  ...(phone ? {} : { cockpitOpen: false }),
  cursor: { target: phone ? { x: 60, y: 120 } : { x: 70, y: 40 }, ms: 0, down: false },
})

/** Mark (Dec 1): slower and calmer. Every wait is 10% longer and cursor moves take 1.35 times as long. */
function calm(s: Script) {
  const after = s.after.bind(s)
  s.after = (seconds, patch) => after(seconds * 1.1, patch)
  s.pace = 1.35
}

function tour(s: Script, phone: boolean) {
  calm(s)
  const { tap, point, press: rawPress, note, scrollTo } = helpers(s, phone)
  /** Every press also clears the label and spotlight of what was pressed. */
  const press = (patch: Parameters<typeof rawPress>[0] = {}) =>
    rawPress((st: SceneState) => ({ ...(typeof patch === 'function' ? patch(st) : patch), tag: null, focus: null }))
  const sd = (desktop: Tag['side'], ph: Tag['side'] = 'bottom') => (phone ? ph : desktop)
  let cap = 0
  const caption = () => s.after(0, { caption: (cap += 1) })

  // 1 · The list
  s.after(0.5, {})
  caption()
  point('kit-filter', 'bottom', 'Show all, only brands, or only campaigns', 1.0, 900)
  s.move(0.1, 'kit-filter-1', 400)
  press(bk({ filter: 1 }))
  s.move(0.5, 'kit-filter-2', 400)
  press(bk({ filter: 2 }))
  s.move(0.5, 'kit-filter-0', 400)
  press(bk({ filter: 0 }))
  note('kit-search', 'bottom', 'Or search by name', 1.4, false)
  s.after(0, noTag)

  // 2 · Add one
  caption()
  point('kit-add', sd('left'), phone ? 'Add opens a new brand or campaign' : 'Add brand or campaign opens a new page', 1.3, 900)
  press({ screen: 'kit', scroll: 0, scrollMs: 0 })
  s.after(0.6, {})

  // 3 · Scan the website
  caption()
  point('bp-web-url', 'bottom', 'Type your website', 0.8, 900)
  press(P({ edit: 'web' }))
  typeInto(s, 'web', 'yourbrand.com', 0.06)
  s.move(0.2, 'bp-web-scan', 500)
  press(P({ scan: 1, edit: null }))
  s.after(0.3, tag('bp-web', 'bottom', 'Brain AI reads the site and fills in name, logo, voice, colors, audience and products'))
  s.after(1.2, P({ scan: 2 }))
  scrollTo('bp-tabs', 900)
  s.after(1.0, P({ scan: 3 }, { tag: null }))
  s.after(1.4, P({ scan: 4 }))
  s.after(0.9, P({ scan: 5 }))
  point('bp-confirm-go', 'top', 'Check it, then Confirm. Nothing is saved before that', 1.6, 800)
  press(P({ scan: 6 }))
  scrollTo(0, 800)
  s.after(0.6, {})
  point('bp-more', 'bottom', 'Add more of your content via URL: an About page, more product pages', 1.4, 800)
  press(P({ more: true }))
  s.after(0.4, {})

  // 4 · Shopify
  caption()
  point('bp-shop-url', 'bottom', 'Selling on Shopify? Type your store address', 0.8, 800)
  press(P({ edit: 'shop' }))
  typeInto(s, 'shop', 'yourbrand.myshopify.com', 0.04)
  s.after(0.2, P({ edit: null }))
  point('bp-shop-go', sd('left', 'top'), 'Connect Shopify Store, then approve in Shopify. Products, images and variants come in. Nothing you filled in is overwritten', 3.0, 700)
  s.after(0, { tag: null, focus: null })

  // 5 · Brand info or Campaign info
  caption()
  scrollTo('bp-tabs', 900)
  s.after(0.4, {})
  point('bp-tab-campaign', 'bottom', 'Brand info for your whole business. Campaign info for one product, offer or season', 2.0, 800)
  press(P({ tab: 'campaign' }))
  s.move(0.6, 'bp-tab-brand', 500)
  press(P({ tab: 'brand' }))

  // 6 · Name, voice, logo
  caption()
  point('bp-name', 'bottom', `${tap} the name to change it`, 0.8, 700)
  press(P({ edit: 'name', name: '' }))
  typeInto(s, 'name', 'YourBrand Running', 0.05)
  s.after(0.3, P({ edit: null }))
  scrollTo(0, 700)
  s.after(0.7, tag('bp-title', 'bottom', 'The title on top changes too. Changes save automatically'))
  s.after(2.2, noTag)
  scrollTo('bp-tabs', 700)
  s.after(0.7, {})
  note('bp-voice', sd('right', 'top'), 'Edit the voice any time. It shapes every line of ad copy', 2.2)
  point('bp-logo-up', sd('right', 'top'), 'Upload new to change the logo', 1.2, 700)
  s.after(0, { tag: null, focus: null })

  const words = () => {
    caption()
    if (phone) scrollTo('bp-colors', 900)
    point('bp-color-add', sd('left'), 'Colors come from your site. + adds another', 1.4, 800)
    point('bp-kw-input', sd('left'), 'Keywords match this brand to templates. 3 or fewer per search works best', 1.0, 700)
    press(P({ edit: 'kw' }))
    typeInto(s, 'kwDraft', 'trail', 0.08)
    s.move(0.2, 'bp-kw-add', 400)
    press(P((page) => ({ kw: [...page.kw, 'trail'], kwDraft: '', edit: null })))
    if (phone) scrollTo('bp-neg', 700)
    point('bp-neg-input', sd('left'), 'Negative words are never used in your ad copy. Anything that slips through is flagged', 1.4, 700)
    press(P({ edit: 'neg' }))
    typeInto(s, 'negDraft', 'cheap', 0.08)
    s.move(0.2, 'bp-neg-add', 400)
    press(P((page) => ({ neg: [...page.neg, 'cheap'], negDraft: '', edit: null })))
    s.after(0.3, {})
  }

  const targets = () => {
    caption()
    scrollTo('bp-eth', 900)
    s.after(0.3, tag('bp-eth', sd('right', 'top'), 'Who the ads are for. Ethnicity is added to image prompts. Not specified is skipped'))
    s.after(1.8, {})
    for (const item of ['Southeast Asian', 'Women', 'Young adults (18–34)', 'Middle age (35–54)']) {
      s.move(0.1, `bp-aud-${item}`, 550)
      press(P((page) => ({ aud: [...page.aud, item] })))
    }
    s.after(0.4, {})
  }

  // 7–8 · Desktop: right column first (it sits beside the name). Phone: one column, top to bottom.
  if (phone) {
    targets()
    words()
  } else {
    words()
    targets()
  }

  // 9 · Documents
  caption()
  scrollTo('bp-docs', 900)
  s.after(0.4, tag('bp-drop', sd('left', 'top'), 'Drop in a PDF, DOCX or TXT: brand notes, product details, ad copy you already wrote'))
  s.after(1.6, P({ drag: true }, { tag: null }))
  s.move(0.1, 'bp-drop', 800)
  press(P({ drag: false, docs: 1 }))
  s.after(0.5, {})
  point('bp-load', sd('left', 'top'), 'Load ad copies brings in the lines you wrote, word for word', 1.2, 800)
  press(P({ load: 1 }))
  s.after(2.0, P({ load: 2 }))
  s.after(0.3, tag('bp-preview', sd('left', 'top'), 'A preview first: each product, New if it is not on the brand yet, and what it gets'))
  s.after(3.0, noTag)
  s.move(0.1, 'bp-confirm-go', 700)
  press(P({ load: 3 }))
  s.after(0.1, toast(`Loaded ${DOC_LOADED} ad copies. ${DOC_NEW.length} new products added.`))
  s.after(1.6, {})
  point('bp-render-new', sd('left', 'top'), 'Render new ad copies writes a fresh batch: 20 hooks, 20 headlines and 20 CTAs for every product. Free, no tokens', 2.6, 800)
  s.after(0, P({ toast: null }, { tag: null, focus: null }))

  // 10 · Products
  caption()
  scrollTo('bp-products', 1000)
  s.after(0.5, tag('bp-prod-n1', 'top', 'The new products from your document, ready for photos'))
  s.after(2.0, noTag)
  point('bp-pname-n2', sd('right', 'top'), `${tap} a product name to rename it`, 0.8, 800)
  press(P((page) => ({ edit: 'n2', names: { ...page.names, n2: '' } })))
  typeProduct(s, 'n2', 'Hydration Vest 5L', 0.05)
  s.after(0.4, P({ edit: null }))
  point('bp-tile-add-n2', sd('right', 'top'), 'Add a product photo. AdRender puts this product into your ads', 1.4, 700)
  press(P((page) => ({ pics: [...page.pics, 'n2'] })))
  s.after(0.6, tag('bp-pic-n2', sd('right', 'top'), 'Your photo is added. Add more angles for better results'))
  s.after(2.0, noTag)
  point('bp-tile-url-n2', sd('right', 'top'), 'URL pulls photos from a product page or image link', 1.8, 600)
  s.after(0, { tag: null, focus: null })
  point('bp-addprod', sd('left', 'bottom'), 'Add product makes a new one. Import from URL pulls one in from its page link', 1.6, 800)
  press(P({ added: true }))
  s.after(0.5, {})
  point('bp-pdel-nw', sd('left', 'bottom'), 'The bin deletes a product', 1.0, 700)
  press(P({ added: false }))
  s.after(0.3, {})

  // 11 · Ad copy per product
  caption()
  point('bp-pcopy-n1', 'top', `${tap} Ad copy to see every line`, 0.8, 800)
  press(P({ open: 'n1' }))
  scrollTo('bp-pcopy-n1', 800)
  s.after(0.6, tag('bp-line-a', 'bottom', 'Each line has a score and a safety check. From document marks lines you loaded'))
  s.after(2.6, noTag)
  if (!phone) {
    s.after(0, { hover: 'clear-n1' })
    s.move(0.1, 'bp-pclear-n1', 600)
    s.after(0.2, tag('bp-pclear-n1', 'bottom', 'The bin deletes all ad copies for this product'))
    s.after(1.8, { hover: null, tag: null })
  } else {
    note('bp-pclear-n1', 'top', 'The bin deletes all ad copies for this product', 1.8)
  }
  point('bp-pmore-n1', sd('left', 'top'), 'Render More writes another 20 hooks, 20 headlines and 20 CTAs for this product only', 1.4, 600)
  press(P({ rendering: 'n1' }))
  s.after(2.2, P((page) => ({ rendering: null, more20: [...page.more20, 'n1'] })))
  s.after(0.1, toast('Trail Socks 3-Pack: added 20 hooks, 20 headlines, 20 CTAs.'))
  s.after(0.3, tag('bp-line-ra', 'bottom', 'New lines arrive on top'))
  s.after(1.8, P({ toast: null }, { tag: null }))

  // 12 · Assets
  caption()
  scrollTo('bp-products', 900)
  s.after(0.4, {})
  point('bp-toggle-assets', 'bottom', 'Assets: logos, people, places and extra product shots this brand can reuse', 1.4, 800)
  press(P({ view: 'assets' }))
  s.after(0.4, {})
  s.move(0.1, 'bp-assets-up', 700)
  press(P({ assets: 3 }))
  s.after(0.5, tag('bp-agrid', sd('top', 'bottom'), 'Tag them to find them fast, and pick them as references when you render'))
  s.after(2.8, noTag)
  s.after(0.3, { dim: true })
  s.after(0.6, {})
}

export const BRANDTOUR_DESKTOP = makeStory((s) => tour(s, false), { initial: start(false), stillWhen: (st) => st.bp.assets > 0 })
export const BRANDTOUR_PHONE = makeStory((s) => tour(s, true), { initial: start(true), stillWhen: (st) => st.bp.assets > 0 })

const SHARED_START = ['Find a brand or campaign', 'Add a new one', 'Scan your website', 'Or connect Shopify', 'Choose Brand info or Campaign info', 'Edit the name, voice and logo']
const SHARED_END = ['Add a document and load your ad copy', 'Products: rename, photos, add and delete', 'Open ad copy and render more', 'Add assets']

export const BRANDTOUR_CAPTIONS = [...SHARED_START, 'Colors, keywords and negative words', 'Pick your audience', ...SHARED_END]
export const BRANDTOUR_PHONE_CAPTIONS = [...SHARED_START, 'Pick your audience', 'Colors, keywords and negative words', ...SHARED_END]
