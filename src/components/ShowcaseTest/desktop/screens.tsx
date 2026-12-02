import { useContext, useEffect, useRef, type ReactNode } from 'react'
import {
  ArrowCounterClockwise,
  ArrowRight,
  BookmarkSimple,
  Books,
  CaretDown,
  UsersFour,
  CaretLeft,
  ChartBar,
  Check,
  CheckCircle,
  CircleNotch,
  ClockCounterClockwise,
  Coins,
  CreditCard,
  DeviceMobile,
  FileArrowUp,
  Globe,
  HandCoins,
  Lightbulb,
  Play,
  RocketLaunch,
  ArrowUpRight,
  MagnifyingGlass,
  Megaphone,
  Package,
  Plus,
  Scan,
  SquaresFour,
  Star,
  Storefront,
  Tag,
  Trash,
  UserCircle,
  UserCircleCheck,
} from '@phosphor-icons/react'
import {
  ACCOUNT,
  BRAND,
  IMAGE_RESULTS,
  INSPIRED_IMAGE,
  INSPIRED_VIDEO,
  KEEP_WORKING,
  QUOTE,
  USE_AGAIN_IMAGE,
  USE_AGAIN_VIDEO,
  VIDEO_RESULTS,
  type Media,
} from '../showcaseData'
import type { SceneState } from '../engine/story'
import { balanceFor, PlayingCtx } from '../engine/layout'
import { cx } from '../../site/cx'
import { Density, PageNav, ResetView } from './chrome'
import { WsDropdown } from './pages'


type Tone = 'blue' | 'violet' | 'orange' | 'green' | 'amber'

function IconTile({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className="color-icon-tile" data-tone={tone}>
      {children}
    </span>
  )
}

export function Clip({ src, video, play, warm = false }: { src: string; video?: string; play: boolean; warm?: boolean }) {
  const playing = useContext(PlayingCtx)
  const ref = useRef<HTMLVideoElement>(null)
  const loaded = useRef(false)
  const active = Boolean(video) && play && playing
  /** `warm`: fetch the clip as soon as the card shows, so it moves the moment the mouse is over it. */
  useEffect(() => {
    const el = ref.current
    if (!el || !video || !warm || loaded.current) return
    loaded.current = true
    el.preload = 'auto'
    el.src = video
    el.load()
  }, [warm, video])
  useEffect(() => {
    const el = ref.current
    if (!el || !video) return
    el.muted = true
    if (active) {
      if (!loaded.current) {
        loaded.current = true
        el.src = video
        el.load()
      }
      void el.play().catch(() => undefined)
    } else {
      el.pause()
    }
  }, [active, video])
  if (!video) return <img src={src} alt="" className="sc-cover" draggable={false} />
  return <video ref={ref} poster={src} muted loop playsInline preload="none" className="sc-cover" />
}

export function Button({
  variant = 'secondary',
  icon,
  children,
  sc,
  className,
}: {
  variant?: 'primary' | 'secondary'
  icon?: ReactNode
  children: ReactNode
  sc?: string
  className?: string
}) {
  return (
    <span data-sc={sc} className={cx('sc-btn', variant === 'primary' ? 'is-primary' : 'is-secondary', className)}>
      {icon}
      {children}
    </span>
  )
}

export function Badge({ children, tone }: { children: ReactNode; tone?: 'success' }) {
  return <span className={cx('sc-badge', tone === 'success' && 'is-success')}>{children}</span>
}

/* ── Home ───────────────────────────────────────────────────── */

function HomeCard({ item, kind, play = false }: { item: Media; kind: 'image' | 'video'; play?: boolean }) {
  return (
    <div className="sc-home-card">
      <div className="sc-home-card-media">
        <Clip src={item.src} video={kind === 'video' ? item.video : undefined} play={play} />
      </div>
      <div className="sc-home-card-foot">
        <span className="sc-truncate">{item.title}</span>
        <span>{kind === 'video' ? 'Video' : 'Image'}</span>
      </div>
    </div>
  )
}

function SubRow({ label, action, children }: { label: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="sc-subrow">
      <div className="sc-subrow-head">
        <p>{label}</p>
        {action}
      </div>
      <div className="sc-grid-4">{children}</div>
    </div>
  )
}

function SectionHeading({ tone, icon, title, subtitle, sc }: { tone: Tone; icon: ReactNode; title: string; subtitle: string; sc?: string }) {
  return (
    <div className="sc-section-heading" data-sc={sc}>
      <IconTile tone={tone}>{icon}</IconTile>
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}

const viewAll = (
  <span className="sc-link">
    View all <ArrowRight size={16} />
  </span>
)

export function HomeScreen({ state }: { state: SceneState }) {
  const busy = state.scanBusy
  return (
    <div className="sc-home">
      <div className="sc-quote-row" data-sc="sc-home-quote">
        <img src="/brand/icons/icon-color.svg" alt="" className="sc-quote-logo" />
        <div>
          <p className="sc-quote-text">“{QUOTE.text}”</p>
          <p className="sc-quote-by">— {QUOTE.by}</p>
        </div>
      </div>

      <div className="sc-home-header">
        <span className="sc-rel">
          <p className="cockpit-page-title home-workspace-title" data-sc="sc-home-ws">
            {state.wsCur >= 1 ? <UsersFour size={16} aria-hidden /> : <UserCircleCheck size={16} aria-hidden />}
            <span className="cockpit-page-title-name">AdRender Workspace</span>
            <span className="sc-slash">/</span>
            <span className="cockpit-page-title-folder">{state.wsCur >= 1 ? 'Studio Team' : ACCOUNT.workspace}</span>
            <CaretDown size={12} aria-hidden />
          </p>
          <WsDropdown state={state} where="home" />
        </span>
        <div className="sc-home-actions" data-sc="sc-home-actions">
          <Button variant="primary" icon={<SquaresFour size={14} />}>
            Browse templates
          </Button>
          <Button icon={<DeviceMobile size={14} />} sc="sc-phoneapp-btn">Get the phone app</Button>
          <Button icon={<Books size={14} />}>My Ads Library</Button>
          <Button icon={<BookmarkSimple size={14} />}>Saved templates</Button>
          <Button icon={<Megaphone size={14} />}>Brands &amp; Campaigns</Button>
          <Button icon={<UserCircle size={14} />}>Profile</Button>
          <Button icon={<HandCoins size={14} />}>Affiliate</Button>
        </div>
      </div>

      <div className="sc-stats" data-sc="sc-home-stats">
        {[
          { label: 'Ads generated', value: ACCOUNT.stats.ads, tone: 'blue' as Tone, icon: <ChartBar size={18} /> },
          { label: 'Templates saved', value: ACCOUNT.stats.saved, tone: 'violet' as Tone, icon: <BookmarkSimple size={18} /> },
          { label: 'Brands', value: ACCOUNT.stats.brands, tone: 'amber' as Tone, icon: <Package size={18} /> },
          { label: 'In progress', value: 0, tone: 'green' as Tone, icon: <CircleNotch size={18} /> },
        ].map((stat) => (
          <div key={stat.label} className="sc-stat">
            <IconTile tone={stat.tone}>{stat.icon}</IconTile>
            <p className="sc-stat-label">{stat.label}</p>
            <p className="sc-stat-value">{stat.value.toLocaleString('en-US')}</p>
          </div>
        ))}
      </div>

      <div className="sc-grid-3">
        <section className="sc-card sc-continue" data-sc="sc-home-continue">
          <div className="sc-card-title-row">
            <IconTile tone="blue">
              <ClockCounterClockwise size={18} />
            </IconTile>
            <p className="sc-card-title">Keep working on</p>
          </div>
          <div className="sc-continue-media">
            <img src={KEEP_WORKING.src} alt="" className="sc-cover" />
          </div>
          <div className="sc-continue-foot">
            <div>
              <p className="sc-strong">{KEEP_WORKING.title}</p>
              <p className="sc-muted-xs">{KEEP_WORKING.when}</p>
            </div>
            <ArrowRight size={16} className="sc-up-right" />
          </div>
        </section>

        <section className={cx('sc-card sc-create', busy && 'cockpit-need-ring')} data-sc="sc-create">
          <div className="sc-card-title-row">
            <IconTile tone="amber">
              <Megaphone size={18} />
            </IconTile>
            <p className="sc-card-title">Create a brand or campaign</p>
          </div>
          <div className="sc-create-fields">
            <span className={cx('sc-input', state.urlFocus && 'is-focus')} data-sc="sc-url">
              {state.url ? <span className="sc-input-text">{state.url}</span> : <span className="sc-input-ph">https://</span>}
              {state.urlFocus && !busy ? <span className="sc-caret" /> : null}
            </span>
            <Button icon={busy ? <CircleNotch size={16} className="sc-spin" /> : <Scan size={16} />} sc="sc-scan" className={cx(busy && 'is-active')}>
              {busy ? 'Scanning…' : 'Scan URL'}
            </Button>
            <span className="sc-input">
              <span className="sc-input-ph">store.myshopify.com</span>
            </span>
            <Button icon={<Storefront size={16} />}>Connect Shopify</Button>
            <Button icon={<FileArrowUp size={16} />} className="sc-span-2">
              Upload docs
            </Button>
          </div>
        </section>

        <section className="sc-card sc-tokens" data-sc="sc-home-tokens">
          <div className="sc-card-title-row">
            <IconTile tone="violet">
              <Coins size={18} />
            </IconTile>
            <p className="sc-card-title">Tokens</p>
            <span className="sc-muted-xs sc-ml-auto">Personal workspace</span>
          </div>
          <p className="sc-big">{balanceFor(state).toLocaleString('en-US')}</p>
          <p className="sc-muted-sm">Available to spend right now</p>
          <div className="sc-token-split" data-sc="sc-token-split">
            <div>
              <p className="sc-muted-sm">Plan tokens</p>
              <p className="sc-strong-lg">{ACCOUNT.plan.tokens}</p>
              <p className="sc-muted-xs">Refills monthly</p>
            </div>
            <div>
              <p className="sc-muted-sm">Top-up tokens</p>
              <p className="sc-strong-lg">{(ACCOUNT.plan.topUp + state.bonus).toLocaleString('en-US')}</p>
              <p className="sc-muted-xs">Never expire</p>
            </div>
          </div>
          <div className="sc-token-actions">
            <Button icon={<Plus size={16} />}>Add tokens</Button>
            <span className="sc-link is-underline">Plans and billing</span>
          </div>
        </section>
      </div>

      <section className="sc-card sc-section" data-sc="sc-use-again">
        <SectionHeading
          tone="blue"
          icon={<ArrowCounterClockwise size={18} />}
          title="Use again"
          sc="sc-use-again-title"
          subtitle="Templates you rendered recently — one click back into Clone."
        />
        <SubRow label="Image">
          {USE_AGAIN_IMAGE.map((item) => (
            <HomeCard key={item.id} item={item} kind="image" />
          ))}
        </SubRow>
        <SubRow label="Video">
          {USE_AGAIN_VIDEO.map((item) => (
            <HomeCard key={item.id} item={item} kind="video" play />
          ))}
        </SubRow>
      </section>

      <section className="sc-card sc-section" data-sc="sc-inspired">
        <SectionHeading
          tone="violet"
          icon={<Lightbulb size={18} />}
          title="Get inspired"
          sc="sc-inspired-title"
          subtitle="Fresh ads from brands that are winning right now."
        />
        <SubRow label="Image" action={viewAll}>
          {INSPIRED_IMAGE.map((item) => (
            <HomeCard key={item.id} item={item} kind="image" />
          ))}
        </SubRow>
        <SubRow label="Video" action={viewAll}>
          {INSPIRED_VIDEO.map((item) => (
            <HomeCard key={item.id} item={item} kind="video" play />
          ))}
        </SubRow>
      </section>

      <section className="sc-card sc-plan" data-sc="sc-home-plan">
        <div className="sc-card-title-row">
          <IconTile tone="green">
            <CreditCard size={18} />
          </IconTile>
          <div>
            <p className="sc-card-title">Your plan</p>
            <p className="sc-strong-lg">{ACCOUNT.plan.name}</p>
            <p className="sc-muted-sm">{ACCOUNT.plan.meta}</p>
          </div>
        </div>
        <p className="sc-muted-sm sc-grow">Up to 1,000 image ads, or up to 83 video ads every month</p>
        <Button>Plans and billing</Button>
        <Button icon={<Plus size={16} />}>Top up</Button>
      </section>

      <HomeUpgrade />
      <HomeTutorials />
    </div>
  )
}

/* ── Home: Get more done (plans) and Tutorials (first three steps), as in the app on Dec 2 2026 ── */

const HOME_PLANS = [
  { name: 'Solo', price: 19, line: 'Up to 150 image ads, or up to 12 video ads every month' },
  { name: 'Growth', price: 49, line: 'Up to 400 image ads, or up to 33 video ads every month' },
  { name: 'Pro', price: 99, line: 'Up to 1,000 image ads, or up to 83 video ads every month', popular: true },
  { name: 'Scale', price: 299, line: 'Up to 3,500 image ads, or up to 291 video ads every month' },
]

const HOME_STEPS = [
  { title: 'Add a brand', line: 'Add the brand your ads are for.', open: true },
  { title: 'Choose ads', line: 'Pick a template to start from.', open: true },
  { title: 'Create ads', line: 'Press Render.', open: false },
]

export function HomeUpgrade({ phone = false }: { phone?: boolean }) {
  return (
    <section className={cx('sc-card scv2-home-block', phone && 'is-phone')} data-sc="sc-home-upgrade">
      <div className="scv2-home-block-head" data-sc="sc-home-upgrade-head">
        <IconTile tone="orange">
          <RocketLaunch size={18} />
        </IconTile>
        <div className="sc-grow">
          <p className="sc-card-title">Get more done</p>
          <p className="sc-muted-sm">More renders every month, the moment you need them.</p>
        </div>
        {phone ? null : (
          <span className="sc-link is-underline">
            Open billing <ArrowRight size={15} />
          </span>
        )}
      </div>
      <div className="scv2-home-plans">
        {HOME_PLANS.map((plan) => {
          const mine = plan.name === ACCOUNT.plan.name
          return (
            <div key={plan.name} className="scv2-home-plan" data-sc={`sc-home-tier-${plan.name.toLowerCase()}`}>
              <p className="scv2-home-plan-top">
                <span>{plan.name}</span>
                <span>
                  ${plan.price}
                  <small>/mo</small>
                </span>
              </p>
              {mine || plan.popular ? (
                <span className="scv2-home-plan-badges">
                  {plan.popular ? <span className="scv2-home-badge">Most popular</span> : null}
                  {mine ? <span className="scv2-home-badge is-mine">Your plan</span> : null}
                </span>
              ) : null}
              <p className="scv2-home-plan-line">{plan.line}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function HomeTutorials({ phone = false }: { phone?: boolean }) {
  return (
    <section className={cx('sc-card scv2-home-block', phone && 'is-phone')} data-sc="sc-home-tutorials">
      <div className="scv2-home-block-head" data-sc="sc-home-tutorials-head">
        <IconTile tone="blue">
          <Play size={17} />
        </IconTile>
        <p className="sc-card-title sc-grow">Tutorials</p>
        <span className="sc-btn scv2-home-yt" data-sc="sc-home-yt">
          <ArrowUpRight size={15} />
          {phone ? 'YouTube' : 'Open YouTube channel'}
        </span>
      </div>
      <div className="scv2-home-steps">
        {HOME_STEPS.map((step) => (
          <div key={step.title} className="scv2-home-step">
            <CheckCircle size={22} weight="fill" className="scv2-home-step-tick" />
            <p className="scv2-home-step-title">{step.title}</p>
            <p className="sc-muted-sm">{step.line}</p>
            {step.open ? (
              <span className="sc-link is-underline">
                Open <ArrowRight size={14} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Brand page ─────────────────────────────────────────────── */

export function BrandScreen({ state, phone = false }: { state: SceneState; phone?: boolean }) {
  const stage = state.brandStage
  const scanning = stage >= 1
  const named = stage >= 2
  const colors = Math.max(0, Math.min(BRAND.colors.length, stage - 2))
  const done = stage >= 13
  const typed = state.url
  return (
    <div className={cx('sc-brand', phone && 'is-phone')}>
      <header className="sc-brand-header" data-sc="sc-brand-top">
        <div className="sc-brand-header-left">
          <span className="sc-icon-btn">
            <CaretLeft size={16} />
          </span>
          {named ? (
            <img src={BRAND.logo} alt="" className="sc-brand-head-logo sc-fade-in" />
          ) : (
            <span className="sc-brand-head-logo is-letter">N</span>
          )}
          <h2 className="sc-truncate">{named ? BRAND.name : 'New brand or campaign'}</h2>
        </div>
        {phone ? null : <p className="sc-muted-sm">Changes save automatically</p>}
      </header>

      <div className="sc-brand-body">
        {scanning ? (
          <div className={cx('sc-banner sc-rise-in', done && 'is-done')} data-sc="sc-banner">
            {done ? <CheckCircle size={18} weight="fill" className="sc-text-success" /> : <CircleNotch size={18} className="sc-spin" />}
            <div>
              <p className="sc-strong">
                {done
                  ? `Brand ready — ${BRAND.products.length} products and ${BRAND.adCopies} ad copies found`
                  : 'Reading your website — building your brand or campaign profile now'}
              </p>
              <p className="sc-muted-sm">
                {done
                  ? 'Review anything you like. It is ready to use in the cockpit.'
                  : 'Brain AI is scanning the site you shared and filling in name, voice, colors, and logo.'}
              </p>
            </div>
          </div>
        ) : null}

        <section className="sc-brand-section">
          <div className="sc-brand-section-head">
            <h3>Brand or campaign setup</h3>
            <Badge>Start here</Badge>
          </div>
          <div className="sc-card sc-setup" data-sc="sc-setup">
            <div className="sc-setup-row">
              <span className="sc-soft-icon" data-sc="sc-scan-icon">
                <Globe size={16} />
              </span>
              <div className="sc-grow">
                <p className="sc-strong">Scan your website</p>
                <p className="sc-muted-xs">Brain AI reads the site and fills in voice, colors, logo, tagline, and more.</p>
              </div>
              <span className="sc-muted-xs">{scanning ? '1/3' : '0/3'}</span>
            </div>
            <div className="sc-setup-url">
              <span className={cx('sc-input is-wide', state.urlFocus && 'is-focus')} data-sc="sc-brand-url">
                {scanning ? (
                  <span className="sc-input-text">https://{BRAND.url}</span>
                ) : typed ? (
                  <span className="sc-input-text">{typed}</span>
                ) : (
                  <span className="sc-input-ph">https://yourwebsite.com</span>
                )}
                {state.urlFocus && !scanning ? <span className="sc-caret" /> : null}
              </span>
              <Button
                sc="sc-brand-scan"
                icon={done ? <Check size={16} /> : scanning ? <CircleNotch size={16} className="sc-spin" /> : <Scan size={16} />}
              >
                {done ? 'Scanned' : scanning ? 'Scanning…' : 'Scan'}
              </Button>
            </div>

            <div className="sc-field-grid">
              <div className="sc-field" data-sc="sc-name">
                <p className="sc-label">Brand or Campaign Name</p>
                <div className={cx('sc-field-box', scanning && !named && 'is-skeleton')}>{named ? <span className="sc-fade-in">{BRAND.name}</span> : null}</div>
              </div>
              <div className="sc-field">
                <p className="sc-label">Logo</p>
                <div className="sc-logo-box">
                  {named ? <img src={BRAND.logo} alt="" className="sc-fade-in" /> : scanning ? <span className="is-skeleton" /> : null}
                </div>
              </div>
              <div className="sc-field sc-span-2" data-sc="sc-voice">
                <p className="sc-label">Brand or Campaign voice</p>
                <div className={cx('sc-field-box is-tall', scanning && stage < 8 && 'is-skeleton')}>
                  {stage >= 8 ? <span className="sc-type-in">{BRAND.voice}</span> : null}
                </div>
              </div>
              <div className="sc-field sc-span-2">
                <p className="sc-label">Target audience</p>
                <div className="sc-audience">
                  {stage >= 8 ? (
                    BRAND.audience.map((item, index) => (
                      <span key={item} className="sc-badge is-chip sc-pop-in" style={{ animationDelay: `${index * 120}ms` }}>
                        {item}
                      </span>
                    ))
                  ) : (
                    <span className={cx('sc-skel-chip', scanning && 'is-skeleton')} />
                  )}
                </div>
              </div>
              <div className="sc-field sc-span-2" data-sc="sc-colors">
                <p className="sc-label">Colors</p>
                <div className="sc-swatches">
                  {BRAND.colors.map((color, index) => (
                    <span
                      key={color}
                      className={cx('sc-swatch', index < colors ? 'sc-pop-in' : 'is-empty')}
                      style={index < colors ? { background: color } : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sc-brand-section" data-sc="sc-products">
          <div className="sc-brand-section-head">
            <h3>Products</h3>
            <span className="sc-muted-xs">{Math.max(0, Math.min(4, stage - 8))} items</span>
          </div>
          <div className="sc-product-grid">
            {BRAND.products.map((product, index) =>
              stage >= 9 + index ? (
                <div key={product.id} className="sc-card sc-product sc-pop-in">
                  <div className="sc-product-media">
                    <img src={product.src} alt="" className="sc-cover" />
                  </div>
                  <p className="sc-strong sc-truncate">{product.name}</p>
                  <p className="sc-mono">{product.copies} ad copies created</p>
                </div>
              ) : (
                <div key={product.id} className="sc-card sc-product is-skeleton-card">
                  <div className={cx('sc-product-media', scanning && 'is-skeleton')} />
                  <span className={cx('sc-skel-line', !scanning && 'is-idle')} />
                  <span className={cx('sc-skel-line is-short', !scanning && 'is-idle')} />
                </div>
              ),
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

/* ── Brands & Campaigns ─────────────────────────────────────── */

const OTHER_BRANDS = [
  { id: 'b1', name: 'Summer Sale', kind: 'Campaign', products: 3, tint: '#e5a33d' },
  { id: 'b2', name: 'Trail Collection', kind: 'Campaign', products: 6, tint: '#52ad50' },
  { id: 'b3', name: 'Studio Line', kind: 'Brand', products: 9, tint: '#9b6bf2' },
]

export function BrandsScreen({ phone = false }: { state: SceneState; phone?: boolean }) {
  return (
    <div className={cx('sc-brands', phone && 'is-phone')}>
      {phone ? (
        <div className="sc-brands-phone-tools">
          <span className="sc-search is-grow">
            <MagnifyingGlass size={16} />
            Search brands or campaigns…
          </span>
          <span className="sc-segmented is-icons">
            <span className="is-on">All</span>
            <span>
              <Megaphone size={14} />
            </span>
          </span>
        </div>
      ) : (
        <header className="sc-page-header">
          <div className="sc-page-row">
            <p className="cockpit-page-title">
              <Megaphone size={16} />
              <span className="cockpit-page-title-name">Brands &amp; Campaigns</span>
            </p>
          </div>
          <div className="sc-page-tools">
            <span className="sc-search" style={{ width: 300 }}>
              <MagnifyingGlass size={16} />
              Search brands or campaigns…
            </span>
            <Segmented options={['All', 'Brands', 'Campaigns']} value={0} />
            <span className="sc-grow" />
            <Button variant="primary" icon={<Plus size={16} />} sc="sc-add-brand">
              Add brand or campaign
            </Button>
          </div>
        </header>
      )}
      <div className="sc-brand-grid">
        {OTHER_BRANDS.map((item) => (
          <div key={item.id} className="sc-card sc-brand-card">
            <span className="sc-brand-card-mark" style={{ background: item.tint }}>
              {item.name.charAt(0)}
            </span>
            <div className="sc-grow">
              <p className="sc-strong sc-truncate">{item.name}</p>
              <div className="sc-brand-card-meta">
                <Badge>{item.kind}</Badge>
                <span className="sc-muted-sm">{item.products} products</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Browse lives in browse.tsx ─────────────────────────── */

export function Segmented({ options, value }: { options: ReactNode[]; value: number }) {
  return (
    <span className="sc-segmented">
      {options.map((option, index) => (
        <span key={index} className={cx(index === value && 'is-on')}>
          {option}
        </span>
      ))}
    </span>
  )
}

/* ── Library ────────────────────────────────────────────────── */

/** My Ads Library right after a render: the new ads wait in Ready, staged for approval. */
export function LibraryScreen({ state }: { state: SceneState }) {
  const video = state.mode === 'video'
  const results = video ? VIDEO_RESULTS : IMAGE_RESULTS
  const lib = state.lib[state.mode]
  return (
    <div className="sc-browse sc-sv sc-library">
      <header className="sc-page-header">
        <div className="sc-page-row">
          <p className="cockpit-page-title sc-sv-title">
            <Books size={16} />
            <span className="cockpit-page-title-name">{video ? 'My Video Ads Library' : 'My Image Ads Library'}</span>
            <span className="scv2-title-slash">/</span>
            <span className="scv2-title-folder">All ads</span>
            <CaretDown size={12} />
          </p>
          <PageNav
            state={state}
            current="library"
            extra={
              <span className="sc-btn is-secondary is-sm scv2-approve-all" data-sc="sc-lib-approve-all">
                <Check size={14} weight="bold" />
                Approve all
              </span>
            }
          />
        </div>
        <div className="sc-page-tools">
          <span className="scv2-status" data-sc="sc-lib-tabs">
            <span className="scv2-status-tab">
              Library <b>{video ? 6 : 24}</b>
            </span>
            <span className="scv2-status-tab is-on">
              Ready <b className="is-ok">{results.length}</b>
            </span>
            <span className="scv2-status-tab">
              Rendering <b>{lib.rendering}</b>
            </span>
            <span className="scv2-status-tab">
              Failed <b>0</b>
            </span>
          </span>
          <span className="sc-search scv2-search-md">
            <MagnifyingGlass size={16} />
            <span className="scv2-ph">Search brand or campaign, product, copy</span>
          </span>
          <span className="scv2-drop">
            All resolutions
            <CaretDown size={12} />
          </span>
          <span className="scv2-drop">
            All sizes
            <CaretDown size={12} />
          </span>
          <Density value={4} prefix="sc-lib" />
          <ResetView />
        </div>
      </header>
      <div className={cx('sc-sv-grid is-four')} key={state.mode} data-sc="sc-lib-grid">
        {results.map((item, index) => (
          <div key={item.id} className="sc-sv-card scv2-sv-card sc-rise-in" style={{ animationDelay: `${index * 90}ms` }} data-sc={`sc-ad-${index}`}>
            <div className="sc-sv-media">
              {'video' in item ? <Clip src={item.src} video={item.video} play /> : <img src={item.src} alt="" className="sc-cover" />}
              <span className="scv2-staged">Staged</span>
              {'video' in item ? <span className="scv2-dur is-low">6s</span> : null}
            </div>
            <div className="scv2-card-foot">
              <span className="scv2-card-row">
                <span className="scv2-card-title sc-truncate">{BRAND.products[index % BRAND.products.length].name}</span>
                <span className="sc-sv-star">
                  <Star size={16} />
                </span>
              </span>
              <span className="scv2-card-meta-row">
                <span>{BRAND.name}</span>
                <span>Just now</span>
              </span>
              <span className="scv2-chips">
                {video ? (
                  <>
                    <i>720p</i>
                    <i>Standard</i>
                    <i>9:16</i>
                  </>
                ) : (
                  <>
                    <i>1K</i>
                    <i>Standard</i>
                    <i>{'ratio' in item ? item.ratio : '4:5'}-1080</i>
                  </>
                )}
              </span>
              <span className="scv2-card-label-row">
                <Tag size={13} />
                <span className="scv2-label is-empty">Add label</span>
                <span className="scv2-approve" data-sc={`sc-approve-${index}`}>
                  <Check size={13} weight="bold" />
                  Approve
                </span>
                <span className="scv2-trash">
                  <Trash size={14} />
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
