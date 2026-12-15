import type { ReactNode } from 'react'
import { SceneFrame, ScenePanel } from '../scenes/SceneFrame'
import './toolScenes.css'

/**
 * Small code-built motion graphics for the Free tools page, one per tool (Dec 15 2026).
 * Built on the home page's SceneFrame, so they play only in view and sit still with reduced motion.
 */

function Frame({ label, children, className }: { label: string; children: ReactNode; className: string }) {
  return (
    <SceneFrame size="card" label={label}>
      <ScenePanel className={`ts ${className}`}>{children}</ScenePanel>
    </SceneFrame>
  )
}

function SizesScene() {
  const frames = [
    { r: '1 / 1', t: '1080×1080' },
    { r: '4 / 5', t: '1080×1350' },
    { r: '9 / 16', t: '1080×1920' },
    { r: '1.91 / 1', t: '1200×628' },
  ]
  return (
    <Frame label="Ad sizes appearing one by one for each platform" className="ts-sizes">
      <div className="ts-chips">
        {['Facebook', 'Instagram', 'TikTok', 'Google'].map((p, i) => (
          <span key={p} className="ts-chip" style={{ animationDelay: `${i * 0.6}s` }}>
            {p}
          </span>
        ))}
      </div>
      <div className="ts-frames">
        {frames.map((f, i) => (
          <div key={f.t} className="ts-frame-col ts-pop" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
            <div className="ts-frame" style={{ aspectRatio: f.r }} />
            <span>{f.t}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function CounterScene() {
  return (
    <Frame label="A headline being typed with a character count and AI rewrites" className="ts-counter">
      <div className="ts-label">Headline</div>
      <div className="ts-field">
        <span className="ts-type">Warm socks for cold nights</span>
      </div>
      <div className="ts-count-row">
        <span>26 / 27</span>
        <span className="ts-pill is-ok">Fits</span>
      </div>
      <div className="ts-bar">
        <i />
      </div>
      <span className="ts-btn ts-pop" style={{ animationDelay: '1.6s' }}>
        Rewrite with AI
      </span>
      {['Cozy socks, cold nights', 'Sleep warm tonight', 'Socks made for winter'].map((line, i) => (
        <div key={line} className="ts-line ts-pop" style={{ animationDelay: `${2.1 + i * 0.3}s` }}>
          {line}
        </div>
      ))}
    </Frame>
  )
}

function RatioScene() {
  return (
    <Frame label="One rectangle changing shape between common aspect ratios" className="ts-ratio">
      <div className="ts-ratio-stage">
        <div className="ts-morph" />
      </div>
      <div className="ts-ratio-labels">
        {['1:1', '4:5', '9:16', '16:9'].map((r, i) => (
          <span key={r} style={{ animationDelay: `${i * 1.5}s` }}>
            {r}
          </span>
        ))}
      </div>
    </Frame>
  )
}

function StoreScene() {
  return (
    <Frame label="A store address scanned into products and then an ad" className="ts-store">
      <div className="ts-url">
        <span className="ts-type">yourstore.com</span>
      </div>
      <div className="ts-products">
        {[0, 1, 2].map((i) => (
          <div key={i} className="ts-product ts-pop" style={{ animationDelay: `${0.9 + i * 0.3}s` }}>
            <i />
            <b />
          </div>
        ))}
      </div>
      <div className="ts-ad ts-pop" style={{ animationDelay: '2.2s' }}>
        <i />
        <b />
        <span>Shop now</span>
      </div>
    </Frame>
  )
}

function ResizeScene() {
  return (
    <Frame label="One ad rebuilt in square, portrait and vertical sizes" className="ts-resize">
      <div className="ts-resize-row">
        {['1 / 1', '4 / 5', '9 / 16'].map((r, i) => (
          <div key={r} className="ts-mini-ad ts-pop" style={{ aspectRatio: r, animationDelay: `${0.3 + i * 0.4}s` }}>
            <i />
            <b />
            <span />
          </div>
        ))}
      </div>
    </Frame>
  )
}

function CropScene() {
  return (
    <Frame label="A crop frame moving across a photo" className="ts-crop">
      <div className="ts-photo">
        <div className="ts-sun" />
        <div className="ts-hill" />
        <div className="ts-cropbox" />
      </div>
      <div className="ts-caption">Crop to 1080 × 1350</div>
    </Frame>
  )
}

function SafeScene() {
  return (
    <Frame label="A phone screen with the covered top and bottom areas highlighted" className="ts-safe">
      <div className="ts-phone">
        <div className="ts-band is-top" />
        <div className="ts-band is-bottom" />
        <div className="ts-icons">
          <i />
          <i />
          <i />
        </div>
        <div className="ts-dash" />
        <div className="ts-headline">Your headline</div>
      </div>
    </Frame>
  )
}

function CostScene() {
  const bars = [
    { k: 'CPM', v: '12.00', h: 70 },
    { k: 'CPC', v: '1.00', h: 45 },
    { k: 'CPA', v: '40.00', h: 90 },
  ]
  return (
    <Frame label="Bars for CPM, cost per click and cost per conversion growing" className="ts-cost">
      <div className="ts-budget">
        Budget <b>1,000</b>
      </div>
      <div className="ts-bars">
        {bars.map((b, i) => (
          <div key={b.k} className="ts-bar-col">
            <span className="ts-bar-val">{b.v}</span>
            <div className="ts-bar-v" style={{ height: `${b.h}%`, animationDelay: `${i * 0.35}s` }} />
            <span>{b.k}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function RoasScene() {
  return (
    <Frame label="A gauge needle settling on the break-even ROAS" className="ts-roas">
      <div className="ts-gauge">
        <div className="ts-arc" />
        <div className="ts-needle" />
        <div className="ts-hub" />
      </div>
      <div className="ts-roas-value">
        <b>2.50</b>
        <span>break-even ROAS</span>
      </div>
      <div className="ts-legend">
        <span className="is-loss">Loss</span>
        <span className="is-profit">Profit</span>
      </div>
    </Frame>
  )
}

function UtmScene() {
  const parts = ['?utm_source=facebook', '&utm_medium=paid_social', '&utm_campaign={{campaign.name}}', '&utm_content={{ad.name}}']
  return (
    <Frame label="A link with tracking parameters added piece by piece" className="ts-utm">
      <div className="ts-link">yourstore.com/products/socks</div>
      {parts.map((p, i) => (
        <div key={p} className="ts-param ts-pop" style={{ animationDelay: `${0.4 + i * 0.45}s` }}>
          {p}
        </div>
      ))}
      <span className="ts-btn ts-pop" style={{ animationDelay: '2.4s' }}>
        Copy link
      </span>
    </Frame>
  )
}

function HeadlineScene() {
  return (
    <Frame label="Headline ideas written one after another" className="ts-ideas">
      <div className="ts-label">What you sell</div>
      <div className="ts-field is-tall">Merino socks that keep feet warm all winter</div>
      <span className="ts-btn is-dark ts-pop" style={{ animationDelay: '0.4s' }}>
        Get headline ideas
      </span>
      {['Warm feet all winter', 'Merino socks, no more cold toes', 'The last socks you buy this winter'].map((line, i) => (
        <div key={line} className="ts-line ts-pop" style={{ animationDelay: `${1 + i * 0.4}s` }}>
          {line}
        </div>
      ))}
    </Frame>
  )
}

function LibraryScene() {
  return (
    <Frame label="A grid of real ads appearing, with one picked" className="ts-library">
      <div className="ts-chips">
        {['Beauty', 'Pets', 'Jewelry'].map((p, i) => (
          <span key={p} className="ts-chip" style={{ animationDelay: `${i * 0.6}s` }}>
            {p}
          </span>
        ))}
      </div>
      <div className="ts-tiles">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`ts-tile ts-pop${i === 4 ? ' is-picked' : ''}`} style={{ animationDelay: `${0.2 + i * 0.2}s` }} />
        ))}
      </div>
    </Frame>
  )
}

function StudioScene() {
  return (
    <Frame label="A product photo placed on new backgrounds" className="ts-studio">
      <div className="ts-studio-stage">
        <div className="ts-bg" />
        <div className="ts-bottle" />
      </div>
      <div className="ts-chips">
        {['Clean white', 'Marble', 'Outdoors'].map((p, i) => (
          <span key={p} className="ts-chip" style={{ animationDelay: `${i * 2}s` }}>
            {p}
          </span>
        ))}
      </div>
    </Frame>
  )
}

const SCENES: Record<string, () => ReactNode> = {
  'ad-size-finder': SizesScene,
  'ad-copy-character-limits': CounterScene,
  'aspect-ratio-and-size-calculator': RatioScene,
  'store-ad-maker': StoreScene,
  'ad-resizer': ResizeScene,
  'ad-cloner': StoreScene,
  'ad-template-library': LibraryScene,
  'product-photo-studio': StudioScene,
  'ad-copy-writer': HeadlineScene,
  'image-crop-for-ad-sizes': CropScene,
  'safe-zone-checker': SafeScene,
  'ad-cost-calculator': CostScene,
  'break-even-roas-calculator': RoasScene,
  'utm-link-builder': UtmScene,
  'ai-headline-ideas': HeadlineScene,
}

export function ToolScene({ slug }: { slug: string }) {
  const Scene = SCENES[slug] ?? SizesScene
  return <Scene />
}
