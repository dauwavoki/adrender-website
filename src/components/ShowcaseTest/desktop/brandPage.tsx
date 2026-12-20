/* eslint-disable react-refresh/only-export-components */
import {
  CaretDown,
  CaretLeft,
  Check,
  CheckCircle,
  CircleNotch,
  DownloadSimple,
  FilePdf,
  Globe,
  Image as ImageIcon,
  Link as LinkIcon,
  MagnifyingGlass,
  Plus,
  ShoppingBag,
  Sparkle,
  Trash,
  UploadSimple,
  X,
} from '@phosphor-icons/react'
import { BRAND } from '../showcaseData'
import type { SceneState } from '../engine/story'
import { cx } from '../../site/cx'
import { PageNav } from './chrome'

/**
 * The brand or campaign page as it looks in the app (Dec 1 2026 screenshots):
 * setup card (Scan your website 0/10, Add more of your content via URL, or, Connect your Shopify store),
 * Brand info | Campaign info, two columns (name, voice, logo, targets | colors, keywords, negative words, documents),
 * Products | Assets toggle, product cards (Add / URL tiles, reference images, template keywords, Ad copy row with
 * bin + Render More), and a confirm bar at the bottom. Drives off `state.bp`.
 */

export const BP_DEFAULT_NAME = 'New Brand or Campaign'
export const BP_DOC = 'brand-notes-and-ad-copy.pdf'
export const BP_SHOP = 'yourbrand.myshopify.com'

const ETHNICITY = ['East Asian', 'South Asian', 'Southeast Asian', 'Black / African', 'Hispanic / Latino', 'Middle Eastern', 'White / European', 'Mixed / Multiracial', 'Not specified']
const GENDER = ['Women', 'Men', 'Non-binary', 'All genders', 'Not specified']
const AGE = ['Children (under 13)', 'Teens (13–17)', 'Young adults (18–34)', 'Middle age (35–54)', 'Seniors (55+)', 'Not specified']
const SCAN_KW = ['running', 'shoes', 'fitness']

/** Products the document adds (no photo yet) and the existing product it adds lines to. */
export const DOC_NEW = [
  { id: 'n1', name: 'Trail Socks 3-Pack' },
  { id: 'n2', name: 'Hydration Vest' },
]
export const DOC_ROWS = [
  { name: 'Trail Socks 3-Pack', fresh: true, counts: '5 hooks · 5 headlines · 5 CTAs' },
  { name: 'Hydration Vest', fresh: true, counts: '5 hooks · 5 headlines · 5 CTAs' },
  { name: 'Ultra Light Runner', fresh: false, counts: '2 hooks · 2 headlines · 1 CTA' },
]
export const DOC_LOADED = 35

type Line = { id: string; text: string; score?: number; doc?: boolean }
const N1_LINES: Record<'Hooks' | 'Headlines' | 'CTAs', Line[]> = {
  Hooks: [
    { id: 'a', text: 'Blister-free from mile one.', doc: true },
    { id: 'b', text: 'Three pairs. Zero hot spots.', doc: true },
  ],
  Headlines: [
    { id: 'c', text: 'Cushion Where It Counts', doc: true },
    { id: 'd', text: 'Built for Long Days on the Trail', doc: true },
  ],
  CTAs: [{ id: 'e', text: 'Grab the 3-Pack', doc: true }],
}
const N1_MORE: Record<'Hooks' | 'Headlines' | 'CTAs', Line> = {
  Hooks: { id: 'ra', text: 'Mile 20 feels like mile 2.', score: 91 },
  Headlines: { id: 'rc', text: 'The Sock Your Long Run Needs', score: 88 },
  CTAs: { id: 're', text: 'Shop Trail Socks', score: 84 },
}

/** The photo each product gets from the Add tile. */
const PICS: Record<string, string> = { n2: '/showcase/compression-vest.webp', n1: '/showcase/speed-elite-shorts.webp' }

const ASSETS = [
  { src: BRAND.logo, tag: 'logo' },
  { src: '/showcase/shoe-product.webp', tag: 'product' },
  { src: '/showcase/shoe-output.webp', tag: 'lifestyle' },
]

type Product = { id: string; name: string; src?: string; copies: number; fresh?: boolean }

/** Products on the page right now, newest first. */
export function bpProducts(state: SceneState): Product[] {
  const { bp } = state
  const list: Product[] = []
  if (bp.added) list.push({ id: 'nw', name: 'New product', copies: 0, fresh: true })
  if (bp.load >= 3) DOC_NEW.forEach((item) => list.push({ ...item, copies: 15 }))
  if (bp.scan >= 4) BRAND.products.forEach((item) => list.push({ id: item.id, name: item.name, src: item.src, copies: item.copies + (item.id === 'p1' && bp.load >= 3 ? 5 : 0) }))
  const ordered = bp.last ? [...list.filter((item) => item.id !== bp.last), ...list.filter((item) => item.id === bp.last)] : list
  return ordered.map((item) => ({ ...item, name: bp.names[item.id] ?? item.name, copies: item.copies + (bp.more20.includes(item.id) ? 60 : 0) }))
}

export function bpTitle(state: SceneState) {
  const { bp } = state
  if (bp.name !== null) return bp.name || ' '
  return bp.scan >= 2 ? BRAND.name : BP_DEFAULT_NAME
}

function Caret() {
  return <i className="scv2-bp-caret" />
}

function Chip({ on, children, sc }: { on: boolean; children: string; sc?: string }) {
  return (
    <span className={cx('sc-kit-opt scv2-bp-opt', on && 'is-on')} data-sc={sc}>
      {children}
    </span>
  )
}

function Field({ label, help, count, sc, children }: { label: string; help?: string; count?: string; sc?: string; children: React.ReactNode }) {
  return (
    <div className="scv2-bp-field" data-sc={sc}>
      <div className="scv2-bp-field-head">
        <div>
          <p className="scv2-bp-label">{label}</p>
          {help ? <p className="sc-muted-xs">{help}</p> : null}
        </div>
        {count ? <span className="sc-muted-xs scv2-bp-count">{count}</span> : null}
      </div>
      {children}
    </div>
  )
}

function WordInput({ draft, ph, sc, focus }: { draft: string; ph: string; sc: string; focus: boolean }) {
  return (
    <div className="scv2-bp-inrow">
      <span className={cx('sc-input is-wide', focus && 'is-focus')} data-sc={`${sc}-input`}>
        {draft ? <span className="sc-input-text">{draft}</span> : <span className="sc-input-ph">{ph}</span>}
        {focus ? <Caret /> : null}
      </span>
      <span className="sc-btn is-secondary" data-sc={`${sc}-add`}>
        <Plus size={15} />
        Add
      </span>
    </div>
  )
}

/* ── Left column: name, voice, logo, targets ───────────────── */

function LeftColumn({ state }: { state: SceneState }) {
  const { bp } = state
  const scanning = bp.scan >= 1 && bp.scan < 5
  const named = bp.scan >= 2
  const voiced = bp.scan >= 3
  const name = bp.name ?? (named ? BRAND.name : BP_DEFAULT_NAME)
  const auto = voiced && bp.aud.length === 0
  const on = (item: string) => bp.aud.includes(item) || (auto && (item === 'All genders' || item === 'Young adults (18–34)'))
  return (
    <div className="scv2-bp-col">
      <Field label="Brand or Campaign Name" help="One name. If a scanned document labels a campaign, that title is used here; otherwise the brand name." sc="bp-name">
        <div className={cx('sc-input is-wide scv2-bp-box', bp.edit === 'name' && 'is-focus', scanning && !named && 'is-skeleton')}>
          <span className={cx('sc-input-text', named && bp.name === null && 'sc-fade-in')}>{name}</span>
          {bp.edit === 'name' ? <Caret /> : null}
        </div>
      </Field>
      <Field label="Brand or Campaign voice" sc="bp-voice">
        <div className={cx('sc-input is-wide scv2-bp-box is-tall', scanning && !voiced && 'is-skeleton')}>
          {voiced ? <span className="sc-type-in">{BRAND.voice}</span> : <span className="sc-input-ph">How this brand or campaign sounds</span>}
        </div>
      </Field>
      <Field label="Logo" sc="bp-logo">
        <div className="scv2-bp-logo">
          <span className={cx('scv2-bp-logo-box', scanning && !named && 'is-skeleton')}>
            {named ? <img src={BRAND.logo} alt="" className="sc-fade-in" /> : <UploadSimple size={18} />}
          </span>
          <span className="sc-btn is-secondary" data-sc="bp-logo-up">
            <UploadSimple size={15} />
            Upload new
          </span>
        </div>
      </Field>
      <Field label="Target audience ethnicity" help={'Appended to ad image prompts for this brand or campaign. "Not specified" or no selection is skipped.'} sc="bp-eth">
        <div className="sc-audience">
          {ETHNICITY.map((item) => (
            <Chip key={item} on={on(item)} sc={`bp-aud-${item}`}>
              {item}
            </Chip>
          ))}
        </div>
      </Field>
      <Field label="Target audience gender" sc="bp-gender">
        <div className="sc-audience">
          {GENDER.map((item) => (
            <Chip key={item} on={on(item)} sc={`bp-aud-${item}`}>
              {item}
            </Chip>
          ))}
        </div>
      </Field>
      <Field label="Target audience age group" sc="bp-age">
        <div className="sc-audience">
          {AGE.map((item) => (
            <Chip key={item} on={on(item)} sc={`bp-aud-${item}`}>
              {item}
            </Chip>
          ))}
        </div>
      </Field>
    </div>
  )
}

/* ── Right column: colors, keywords, negative words, documents ─ */

function RightColumn({ state }: { state: SceneState }) {
  const { bp } = state
  const scanning = bp.scan >= 1 && bp.scan < 5
  const voiced = bp.scan >= 3
  const kw = [...(bp.scan >= 4 ? SCAN_KW : []), ...bp.kw]
  const hasDocs = bp.docs > 0
  return (
    <div className="scv2-bp-col">
      <Field label="Colors" sc="bp-colors">
        <div className="sc-swatches">
          {voiced
            ? BRAND.colors.slice(0, 4).map((color, index) => <span key={color} className="sc-swatch sc-pop-in" style={{ background: color, animationDelay: `${index * 70}ms` }} />)
            : scanning
              ? [0, 1, 2].map((index) => <span key={index} className="sc-swatch is-empty is-skeleton" />)
              : null}
          <span className="scv2-bp-addsw" data-sc="bp-color-add">
            <Plus size={14} />
          </span>
        </div>
      </Field>
      <Field label="General template matching keywords" help="Selectable from brands and campaign template filter. Less words gives more results. Better to have 3 or fewer keywords per search." count={`${kw.length}/5`} sc="bp-kw">
        <WordInput draft={bp.kwDraft} ph="Add a keyword (one word works best)..." sc="bp-kw" focus={bp.edit === 'kw'} />
        {kw.length ? (
          <div className="sc-audience scv2-bp-gap">
            {kw.map((word) => (
              <span key={word} className="sc-badge is-chip sc-pop-in">
                {word}
                <X size={12} />
              </span>
            ))}
          </div>
        ) : null}
      </Field>
      <Field label="Negative words" help="Words or phrases Brain AI must never use in hooks, headlines, CTAs, or subject lines. Anything that slips through is flagged by the safety check." count={`${bp.neg.length}/200`} sc="bp-neg">
        <WordInput draft={bp.negDraft} ph="Add a banned word or phrase..." sc="bp-neg" focus={bp.edit === 'neg'} />
        <div className="sc-audience scv2-bp-gap" data-sc="bp-neg-list">
          {bp.neg.length ? (
            bp.neg.map((word) => (
              <span key={word} className="sc-badge is-chip is-danger sc-pop-in">
                {word}
                <X size={12} />
              </span>
            ))
          ) : (
            <span className="sc-muted-xs">No negative words yet. Add brand-off-limits language like cheap, guaranteed, or a competitor name.</span>
          )}
        </div>
      </Field>
      <Field
        label="Documents"
        help="Upload a document (voice, colours, audience, products, banned words). Render new ad copies reads it and writes a fresh batch. Load ad copies brings in lines already written in the file. You review and confirm before anything is saved."
        count={hasDocs ? `${bp.docs} file` : 'None yet'}
        sc="bp-docs"
      >
        <span className={cx('scv2-bp-gbtn', !hasDocs && 'is-off')} data-sc="bp-render-new">
          <Sparkle size={16} />
          Render new ad copies
        </span>
        <p className="sc-muted-xs">Reads your documents and writes fresh ad copies: 20 hooks, 20 headlines and 20 CTAs for every product. Each click adds a new batch.</p>
        <span className={cx('scv2-bp-gbtn', !hasDocs && 'is-off', bp.load === 1 && 'is-busy')} data-sc="bp-load">
          <DownloadSimple size={16} />
          {bp.load === 1 ? 'Reading your documents…' : 'Load ad copies'}
        </span>
        <p className="sc-muted-xs">Loads the products and ad copies already written in your documents, exactly as written. Products that aren&apos;t on this brand yet are added.</p>
        {bp.load === 2 ? (
          <div className="scv2-bp-preview sc-rise-in" data-sc="bp-preview">
            {DOC_ROWS.map((row) => (
              <div key={row.name} className="scv2-bp-prow">
                <span className="sc-truncate">{row.name}</span>
                {row.fresh ? <span className="sc-badge is-success">New</span> : null}
                <span className="sc-muted-xs">{row.counts}</span>
              </div>
            ))}
            <div className="scv2-bp-prow is-muted">
              <span>No product named (2)</span>
              <span className="sc-muted-xs">Not loaded</span>
            </div>
          </div>
        ) : null}
        <div className={cx('sc-kit-drop scv2-bp-drop', bp.drag && 'is-over')} data-sc="bp-drop">
          <span className="sc-soft-icon">
            <UploadSimple size={20} />
          </span>
          <p className="sc-strong">Drop PDFs, DOCX, or TXT — or click anywhere here</p>
          <p className="sc-muted-xs">PDF, DOCX, or TXT — max 10MB per file</p>
          {bp.drag ? (
            <span className="sc-kit-ghost">
              <FilePdf size={16} />
              {BP_DOC}
            </span>
          ) : null}
        </div>
        {hasDocs ? (
          <div className="scv2-bp-file sc-rise-in" data-sc="bp-file">
            <FilePdf size={16} className="sc-text-danger" />
            <span className="sc-truncate">{BP_DOC}</span>
            <Trash size={15} />
          </div>
        ) : null}
      </Field>
    </div>
  )
}

/* ── Products and Assets ───────────────────────────────────── */

function CopyPanel({ state }: { state: SceneState }) {
  const more = state.bp.more20.includes('n1')
  return (
    <div className="scv2-bp-copy sc-rise-in" data-sc="bp-copy-panel">
      {(['Hooks', 'Headlines', 'CTAs'] as const).map((cat) => {
        const lines = more ? [N1_MORE[cat], ...N1_LINES[cat]] : N1_LINES[cat]
        return (
          <div key={cat} className="scv2-bp-cat">
            <div className="scv2-bp-cat-head">
              <span>{cat}</span>
              <Plus size={15} />
            </div>
            {lines.map((line) => (
              <div key={line.id} className={cx('scv2-bp-line', !line.doc && 'sc-rise-in')} data-sc={`bp-line-${line.id}`}>
                <div className="sc-grow">
                  <p>{line.text}</p>
                  <div className="scv2-bp-line-meta">
                    <span>Performance score {line.score ?? '—'}/100</span>
                    <span className="scv2-bp-safe">Safety: Pass</span>
                    {line.doc ? <span>From document</span> : null}
                  </div>
                </div>
                <Trash size={15} className="scv2-bp-line-bin" />
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

function ProductCard({ state, item }: { state: SceneState; item: Product }) {
  const { bp } = state
  const open = bp.open === item.id
  const busy = bp.rendering === item.id
  return (
    <div className={cx('sc-card scv2-bp-product', item.fresh && 'sc-pop-in')} data-sc={`bp-prod-${item.id}`}>
      <div className="scv2-bp-ptop">
        <p className={cx('scv2-bp-pname', bp.edit === item.id && 'is-edit')} data-sc={`bp-pname-${item.id}`}>
          {item.name}
          {bp.edit === item.id ? <Caret /> : null}
        </p>
        <span className="scv2-bp-pdel" data-sc={`bp-pdel-${item.id}`}>
          <Trash size={16} />
        </span>
      </div>
      <div className="scv2-bp-tiles" data-sc={`bp-tiles-${item.id}`}>
        {item.src ? (
          <span className="scv2-bp-ref">
            <img src={item.src} alt="" className="sc-cover" />
          </span>
        ) : null}
        {bp.pics.includes(item.id) && PICS[item.id] ? (
          <span className="scv2-bp-ref sc-pop-in" data-sc={`bp-pic-${item.id}`}>
            <img src={PICS[item.id]} alt="" className="sc-cover" />
          </span>
        ) : null}
        <span className="scv2-bp-tile" data-sc={`bp-tile-add-${item.id}`}>
          <UploadSimple size={15} />
          Add
        </span>
        <span className="scv2-bp-tile" data-sc={`bp-tile-url-${item.id}`}>
          <Globe size={15} />
          URL
        </span>
      </div>
      <p className="sc-muted-xs">{(item.src ? 1 : 0) + (bp.pics.includes(item.id) ? 1 : 0)} reference images</p>
      <div className="scv2-bp-sep" />
      <p className="scv2-bp-label">
        Template keywords <span className="sc-badge">0/5</span>
      </p>
      <WordInput draft="" ph="Add a keyword (one word works best)..." sc={`bp-pkw-${item.id}`} focus={false} />
      <div className="scv2-bp-sep" />
      <div className="scv2-bp-copyrow" data-sc={`bp-pcopy-${item.id}`}>
        <span className="scv2-bp-copyhead">
          <CaretDown size={14} className={cx('sc-kit-caret', open && 'is-open')} />
          Ad copy
          <span className={cx('sc-badge', busy && 'is-busy')} key={item.copies}>
            {item.copies}
          </span>
        </span>
        <span className="sc-grow" />
        <span className="scv2-bp-icon scv2-rel" data-sc={`bp-pclear-${item.id}`}>
          <Trash size={16} />
          {state.hover === `clear-${item.id}` ? <span className="scv2-tip is-above">Delete all ad copies</span> : null}
        </span>
        <span className={cx('scv2-bp-more', busy && 'is-busy')} data-sc={`bp-pmore-${item.id}`}>
          {busy ? <CircleNotch size={14} className="sc-spin" /> : <Sparkle size={14} />}
          {busy ? 'Rendering…' : 'Render More'}
        </span>
      </div>
      {open && item.id === 'n1' ? <CopyPanel state={state} /> : null}
    </div>
  )
}

function ProductsSection({ state }: { state: SceneState }) {
  const { bp } = state
  const products = bpProducts(state)
  const assets = bp.view === 'assets'
  return (
    <section className="scv2-bp-products" data-sc="bp-products">
      <div className="scv2-bp-phead">
        <h3>Products</h3>
        <span className="sc-segmented" data-sc="bp-toggle">
          <span className={cx(!assets && 'is-on')} data-sc="bp-toggle-products">
            Products
          </span>
          <span className={cx(assets && 'is-on')} data-sc="bp-toggle-assets">
            Assets
          </span>
        </span>
        <span className="sc-grow" />
        {assets ? null : (
          <>
            <span className="sc-btn is-secondary" data-sc="bp-import">
              <DownloadSimple size={15} />
              Import from URL
            </span>
            <span className="sc-btn is-primary scv2-bp-white" data-sc="bp-addprod">
              <Plus size={15} />
              Add product
            </span>
          </>
        )}
      </div>
      {assets ? (
        <div className="scv2-bp-assets sc-fade-in" data-sc="bp-assets">
          <div className="scv2-bp-ahead">
            <h4>
              Assets <span className="sc-muted-sm">{bp.assets} assets</span>
            </h4>
            <span className="sc-btn is-primary scv2-bp-white" data-sc="bp-assets-up">
              <UploadSimple size={15} />
              Upload
            </span>
          </div>
          <span className="sc-search is-wide scv2-bp-search">
            <MagnifyingGlass size={16} />
            Search assets by name or tag...
          </span>
          <p className="sc-muted-xs">Pictures this brand or campaign can reuse: logos, people, places, extra product shots. Add tags to find them fast. You can pick them as references when you render. JPG, PNG or WebP, up to 10 MB each.</p>
          {bp.assets === 0 ? (
            <div className="sc-kit-drop scv2-bp-drop">
              <span className="sc-soft-icon">
                <ImageIcon size={20} />
              </span>
              <p className="sc-strong">No assets yet</p>
              <p className="sc-muted-xs">Drop images here or click to upload</p>
            </div>
          ) : (
            <div className="scv2-bp-agrid" data-sc="bp-agrid">
              {ASSETS.slice(0, bp.assets).map((asset, index) => (
                <div key={asset.src} className="scv2-bp-asset sc-pop-in" style={{ animationDelay: `${index * 90}ms` }} data-sc={`bp-asset-${index}`}>
                  <img src={asset.src} alt="" className="sc-cover" />
                  <span className="sc-badge is-chip">{asset.tag}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <span className="sc-search is-wide scv2-bp-search" data-sc="bp-psearch">
            <MagnifyingGlass size={16} />
            Search products...
          </span>
          {products.length === 0 ? <p className="sc-muted-sm">No products yet. Scan a website, connect Shopify, load a document, or add one.</p> : null}
          {products.map((item) => (
            <ProductCard key={item.id} state={state} item={item} />
          ))}
        </>
      )}
    </section>
  )
}

/* ── Page ───────────────────────────────────────────────────── */

export function BrandPage({ state, phone = false }: { state: SceneState; phone?: boolean }) {
  const { bp } = state
  const scanning = bp.scan >= 1 && bp.scan < 5
  const used = bp.scan >= 1 ? (bp.more ? 2 : 1) : 0
  const title = bpTitle(state)
  return (
    <div className={cx('sc-brand scv2-bp', phone && 'is-phone')}>
      <header className="sc-brand-header" data-sc="bp-top">
        <div className="sc-brand-header-left">
          <span className="sc-icon-btn" data-sc="bp-back">
            <CaretLeft size={16} />
          </span>
          {bp.scan >= 2 ? <img src={BRAND.logo} alt="" className="sc-brand-head-logo sc-fade-in" /> : <span className="sc-brand-head-logo is-letter">{title.trim().charAt(0) || 'N'}</span>}
          <h2 className="sc-truncate" data-sc="bp-title">
            {title}
          </h2>
        </div>
        {phone ? null : (
          <div className="sc-brand-header-right">
            <p className="sc-muted-sm">Changes save automatically</p>
            <PageNav state={state} current="brands" />
          </div>
        )}
      </header>

      <div className="sc-brand-body scv2-bp-body">
        <section>
          <div className="sc-brand-section-head">
            <h3>Brand or campaign setup</h3>
            <span className="sc-badge">Start here</span>
          </div>
          <div className="sc-card scv2-bp-setup" data-sc="bp-setup">
            <div className="scv2-bp-src" data-sc="bp-web">
              <div className="sc-setup-row">
                <span className="sc-soft-icon">
                  <Globe size={16} />
                </span>
                <div className="sc-grow">
                  <p className="sc-strong">Scan your website</p>
                  <p className="sc-muted-xs">Brain AI reads the site and fills in voice, colors, logo, tagline, and more. You review and confirm before anything is saved.</p>
                </div>
                <span className="sc-muted-xs" data-sc="bp-web-count">
                  {used}/10
                </span>
              </div>
              <div className="sc-setup-url">
                <span className={cx('sc-input is-wide', bp.edit === 'web' && 'is-focus')} data-sc="bp-web-url">
                  <Globe size={15} className="sc-text-muted" />
                  {bp.web ? <span className="sc-input-text">{bp.web}</span> : <span className="sc-input-ph">https://brand.com</span>}
                  {bp.edit === 'web' ? <Caret /> : null}
                </span>
                <span className={cx('sc-btn is-ghost scv2-bp-scan', scanning && 'is-busy')} data-sc="bp-web-scan">
                  {bp.scan >= 6 ? <Check size={16} /> : scanning ? <CircleNotch size={16} className="sc-spin" /> : <Sparkle size={16} />}
                  {bp.scan >= 6 ? 'Scanned' : scanning ? 'Scanning…' : 'Scan'}
                </span>
              </div>
              {bp.more ? (
                <div className="sc-setup-url sc-rise-in">
                  <span className="sc-input is-wide">
                    <Globe size={15} className="sc-text-muted" />
                    <span className="sc-input-ph">https://brand.com/about</span>
                  </span>
                </div>
              ) : null}
              <span className="scv2-bp-link" data-sc="bp-more">
                <Plus size={13} />
                Add more of your content via URL
              </span>
            </div>
            <div className="scv2-bp-or">
              <span>or</span>
            </div>
            <div className="scv2-bp-src" data-sc="bp-shop">
              <div className="sc-setup-row">
                <span className="sc-soft-icon">
                  <ShoppingBag size={16} />
                </span>
                <div className="sc-grow">
                  <p className="sc-strong">Connect your Shopify store</p>
                  <p className="sc-muted-xs">Imports your real product catalog (names, images, variants) and fills in any missing brand details — voice, colors, logo, tagline — from your store. Existing values are never overwritten.</p>
                </div>
              </div>
              <div className="sc-setup-url">
                <span className={cx('sc-input is-wide', bp.edit === 'shop' && 'is-focus')} data-sc="bp-shop-url">
                  <Globe size={15} className="sc-text-muted" />
                  {bp.shop ? <span className="sc-input-text">{bp.shop}</span> : <span className="sc-input-ph">your-store.myshopify.com</span>}
                  {bp.edit === 'shop' ? <Caret /> : null}
                </span>
                <span className="sc-btn is-secondary" data-sc="bp-shop-go">
                  <LinkIcon size={16} />
                  Connect Shopify Store
                </span>
              </div>
              <p className="sc-muted-xs">You&apos;ll be redirected to Shopify to approve read_products access.</p>
            </div>
          </div>
        </section>

        <section>
          <span className="sc-segmented scv2-bp-tabs" data-sc="bp-tabs">
            <span className={cx(bp.tab === 'brand' && 'is-on')} data-sc="bp-tab-brand">
              Brand info
            </span>
            <span className={cx(bp.tab === 'campaign' && 'is-on')} data-sc="bp-tab-campaign">
              Campaign info
            </span>
          </span>
          <div className="scv2-bp-grid">
            <LeftColumn state={state} />
            <RightColumn state={state} />
          </div>
        </section>

        <ProductsSection state={state} />
      </div>
    </div>
  )
}

/* ── Confirm bar and toast ─────────────────────────────────── */

export function BrandPageOverlay({ state }: { state: SceneState }) {
  const { bp } = state
  if (state.screen !== 'kit' || !bp.on) return null
  let confirm: string | null = null
  if (bp.scan === 5) confirm = 'Review the name, voice, colors, logo, audience and products. Nothing is saved until you confirm.'
  else if (bp.load === 2) confirm = `Nothing is saved until you confirm. ${DOC_NEW.length} new products will be added. ${DOC_LOADED} ad copies will be loaded.`
  return (
    <>
      {confirm ? (
        <div className="scv2-bp-confirm sc-rise-in" data-sc="bp-confirm" key={confirm}>
          <p>{confirm}</p>
          <span className="sc-btn is-secondary" data-sc="bp-confirm-no">
            Discard
          </span>
          <span className="sc-btn is-primary" data-sc="bp-confirm-go">
            Confirm
          </span>
        </div>
      ) : null}
      {bp.toast ? (
        <div className="sc-kit-toast scv2-bp-toast" key={bp.toast.key} data-sc="bp-toast">
          {bp.toast.busy ? <CircleNotch size={16} className="sc-spin" /> : <CheckCircle size={16} weight="fill" className="sc-text-success" />}
          <span>{bp.toast.text}</span>
        </div>
      ) : null}
    </>
  )
}
