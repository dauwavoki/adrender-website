import type { ReactNode } from 'react'
import { ArrowsOut, Coins, Image, Sparkle, VideoCamera } from '@phosphor-icons/react'
import { getSignupUrl } from '../lib/appUrl'
import { IconTile, type TileTone } from './site/IconTile'

type Accent = {
  from: string
  to: string
}

type RateColumns = {
  resolution: string
  standard: string
  pro: string
}

type RateRow = {
  resolution: string
  standard: number
  pro: number
}

type RateTable = {
  title: string
  accent: Accent
  columns: RateColumns
  unitLabel: string
  rows: RateRow[]
}

type TokenPack = {
  price: number
  tokens: number
  badge?: string
}

type TokenBuysContent = {
  heading: string
  subline: string
  imageAds: RateTable
  videoUpscale: {
    title: string
    accent: Accent
    targets: string[]
    /**
     * Per source render (grouped by the tier it was rendered on): price per
     * second to reach each target when upscaling with Standard or with Pro.
     * null = not an upscale.
     */
    groups: { renderedOn: string; rows: { from: string; standard: (number | null)[]; pro: (number | null)[] }[] }[]
    notes: string[]
  }
  videoAds: RateTable & {
    duration: {
      standardMaxSeconds: number
      proMaxSeconds: number
      minSeconds: number
    }
  }
  topUps: {
    title: string
    accent: Accent
    packs: TokenPack[]
    notes: string[]
  }
  included: {
    title: string
    inputsNote: string
    modelsNote: string
    mainModels: string[]
    supplementaryModels: string[]
  }
}

/** Edit token rates, pack prices, and limits here. */
const TOKEN_BUYS: TokenBuysContent = {
  heading: 'What 1 token buys',
  subline: '1 token = one 1K image ad. Everything else scales from there.',
  imageAds: {
    title: 'Image ads',
    accent: { from: '#00e5ff', to: '#2f80ff' },
    columns: { resolution: 'Resolution', standard: 'Standard', pro: 'Pro' },
    unitLabel: '(tokens)',
    rows: [
      { resolution: '1K', standard: 1, pro: 2 },
      { resolution: '2K', standard: 2, pro: 4 },
      { resolution: '4K', standard: 4, pro: 8 },
    ],
  },
  videoAds: {
    title: 'Video ads',
    accent: { from: '#7b4fd4', to: '#e23d9b' },
    columns: { resolution: 'Resolution', standard: 'Standard', pro: 'Pro' },
    unitLabel: 'tokens per second',
    rows: [
      { resolution: '480p Flash', standard: 3, pro: 6 },
      { resolution: '480p', standard: 5, pro: 7 },
      { resolution: '720p Flash', standard: 6, pro: 9 },
      { resolution: '720p', standard: 8, pro: 11 },
      { resolution: '1080p', standard: 13, pro: 16 },
      { resolution: '4K', standard: 22, pro: 27 },
    ],
    duration: { standardMaxSeconds: 15, proMaxSeconds: 30, minSeconds: 4 },
  },
  videoUpscale: {
    title: 'Video upscale',
    accent: { from: '#7b4fd4', to: '#00e5ff' },
    targets: ['720p', '1080p', '4K'],
    // Upscale = native price at the target on the tier picked for the upscale
    // (Standard 8/13/22, Pro 11/16/27) − price per second paid for the render.
    groups: [
      {
        renderedOn: 'Rendered on Standard',
        rows: [
          { from: '480p Flash', standard: [5, 10, 19], pro: [8, 13, 24] },
          { from: '480p', standard: [3, 8, 17], pro: [6, 11, 22] },
          { from: '720p Flash', standard: [null, 7, 16], pro: [null, 10, 21] },
          { from: '720p', standard: [null, 5, 14], pro: [null, 8, 19] },
          { from: '1080p', standard: [null, null, 9], pro: [null, null, 14] },
        ],
      },
      {
        renderedOn: 'Rendered on Pro',
        rows: [
          { from: '480p Flash', standard: [2, 7, 16], pro: [5, 10, 21] },
          { from: '480p', standard: [1, 6, 15], pro: [4, 9, 20] },
          { from: '720p Flash', standard: [null, 4, 13], pro: [null, 7, 18] },
          { from: '720p', standard: [null, 2, 11], pro: [null, 5, 16] },
          { from: '1080p', standard: [null, null, 6], pro: [null, null, 11] },
        ],
      },
    ],
    notes: [
      'Tokens per second. Pick Standard or Pro when you upscale. You pay the price of the new resolution on the tier you pick, minus what you paid for the render.',
      'So a render plus its upscale costs the same as rendering at that resolution on the tier you upscaled with.',
    ],
  },
  topUps: {
    title: 'Top-ups',
    accent: { from: '#f5b031', to: '#ff6b2b' },
    packs: [
      { price: 12, tokens: 100 },
      { price: 30, tokens: 300 },
      { price: 75, tokens: 900, badge: 'Popular' },
      { price: 180, tokens: 2400 },
      { price: 400, tokens: 6000, badge: 'Best value' },
      { price: 750, tokens: 12000, badge: 'Ultimate savings' },
    ],
    notes: ['Top-up tokens never expire.', 'Failed renders are refunded.'],
  },
  included: {
    title: 'Included in every price',
    inputsNote: "Token prices include your input templates. We don't charge extra for video templates, reskinning or references.",
    modelsNote: 'We only use top-tier AI models, each picked for the job its skill does best.',
    mainModels: ['Nano Banana 2.1', 'Gemini 3 Pro', 'GPT Image 2.6', 'Seedance 2.5', 'Seedance 2.0'],
    supplementaryModels: ['Seedream 5.5', 'FLUX 3', 'Wan 2.6', 'Kling 4.0'],
  },
}

/** Image rates and quality names for scenes that must match this table. */
export const IMAGE_AD_RATES = TOKEN_BUYS.imageAds.rows
export const IMAGE_QUALITY_LABELS = {
  standard: TOKEN_BUYS.imageAds.columns.standard,
  pro: TOKEN_BUYS.imageAds.columns.pro,
} as const
export const TOKEN_TOP_UPS = TOKEN_BUYS.topUps.packs

function formatTokens(value: number) {
  return value.toLocaleString('en-US')
}

function formatPrice(amount: number) {
  return `$${amount.toLocaleString('en-US')}`
}

function durationNotes(video: TokenBuysContent['videoAds']) {
  const { columns, duration } = video
  return [
    `${columns.standard} up to ${duration.standardMaxSeconds}s, ${columns.pro} up to ${duration.proMaxSeconds}s.`,
    `${duration.minSeconds} seconds minimum.`,
  ]
}

function listNames(names: string[]) {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

function UpscaleCard({ upscale, signupUrl }: { upscale: TokenBuysContent['videoUpscale']; signupUrl: string }) {
  const cell = (value: number | null, key: string) => (
    <td key={key} className="num">
      {value === null ? <span className="site-muted" aria-label="not an upscale">–</span> : <TokenFigure value={value} />}
    </td>
  )
  return (
    <BuyCard title={upscale.title} signupUrl={signupUrl} tone="violet" icon={ArrowsOut}>
      <table className="site-table site-table-upscale">
        <caption className="sr-only">Video upscale, tokens per second, by the render you start from and the tier and resolution you upscale to</caption>
        <thead>
          <tr>
            <th scope="col" rowSpan={2}>
              From
            </th>
            <th scope="colgroup" colSpan={upscale.targets.length} className="num site-upscale-group">
              Upscale with Standard
            </th>
            <th scope="colgroup" colSpan={upscale.targets.length} className="num site-upscale-group">
              Upscale with Pro
            </th>
          </tr>
          <tr>
            {['standard', 'pro'].flatMap((tier) =>
              upscale.targets.map((target) => (
                <th key={`${tier}-${target}`} scope="col" className="num site-upscale-target">
                  to {target}
                </th>
              )),
            )}
          </tr>
        </thead>
        {upscale.groups.map((group) => (
          <tbody key={group.renderedOn}>
            <tr className="site-upscale-section">
              <th scope="rowgroup" colSpan={1 + upscale.targets.length * 2}>
                {group.renderedOn}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={`${group.renderedOn}-${row.from}`}>
                <th scope="row">{row.from}</th>
                {row.standard.map((value, index) => cell(value, `s-${index}`))}
                {row.pro.map((value, index) => cell(value, `p-${index}`))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <div className="site-buy-notes">
        {upscale.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </BuyCard>
  )
}

function IncludedCard({ included }: { included: TokenBuysContent['included'] }) {
  return (
    <article className="site-plan site-token-included site-token-area-included">
      <div className="site-plan-head">
        <IconTile tone="blue" size={32}>
          <Sparkle size={16} />
        </IconTile>
        <h3>{included.title}</h3>
      </div>
      <div className="site-token-included-body">
        <p>{included.inputsNote}</p>
        <p>{included.modelsNote}</p>
        <p>
          <strong>Main models:</strong> {listNames(included.mainModels)}.
        </p>
        <p>
          <strong>Supplementary models:</strong> {listNames(included.supplementaryModels)}.
        </p>
      </div>
    </article>
  )
}

function TokenFigure({ value }: { value: number }) {
  return <span className="num">{formatTokens(value)}</span>
}

function BuyCard({
  title,
  tone,
  icon: Icon,
  signupUrl,
  children,
}: {
  title: string
  tone: TileTone
  icon: typeof Image
  signupUrl: string
  children: ReactNode
}) {
  return (
    <article className="site-plan">
      <a href={signupUrl} className="site-buy-link" aria-label={`${title}: start free`}>
        <div className="site-plan-head">
          <IconTile tone={tone} size={32}>
            <Icon size={16} />
          </IconTile>
          <h3>{title}</h3>
        </div>
        {children}
      </a>
    </article>
  )
}

function RateCard({ table, notes, signupUrl, tone, icon }: { table: RateTable; notes?: string[]; signupUrl: string; tone: TileTone; icon: typeof Image }) {
  return (
    <BuyCard title={table.title} signupUrl={signupUrl} tone={tone} icon={icon}>
      <table className="site-table">
        <caption className="sr-only">{`${table.title} by resolution, ${table.unitLabel}`}</caption>
        <thead>
          <tr>
            <th scope="col">{table.columns.resolution}</th>
            <th scope="col" className="num">
              {table.columns.standard}
            </th>
            <th scope="col" className="num">
              {table.columns.pro}
            </th>
          </tr>
          <tr>
            <td />
            <th scope="colgroup" colSpan={2} className="num">
              {table.unitLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.resolution}>
              <th scope="row">{row.resolution}</th>
              <td className="num">
                <TokenFigure value={row.standard} />
              </td>
              <td className="num">
                <TokenFigure value={row.pro} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {notes && notes.length > 0 ? (
        <div className="site-buy-notes">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      ) : null}
    </BuyCard>
  )
}

function TopUpsCard({ topUps, signupUrl }: { topUps: TokenBuysContent['topUps']; signupUrl: string }) {
  return (
    <BuyCard title={topUps.title} signupUrl={signupUrl} tone="amber" icon={Coins}>
      <table className="site-table">
        <caption className="sr-only">Token top-up packs</caption>
        <tbody>
          {topUps.packs.map((pack) => (
            <tr key={pack.price}>
              <th scope="row">
                <span className="site-pack-price">
                  {formatPrice(pack.price)}
                  {pack.badge ? <span className="site-badge">{pack.badge}</span> : null}
                </span>
              </th>
              <td className="num">
                <TokenFigure value={pack.tokens} /> tokens
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="site-buy-notes">
        {topUps.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </BuyCard>
  )
}

export function TokenBuys() {
  const signupUrl = getSignupUrl()
  const videoNotes = durationNotes(TOKEN_BUYS.videoAds)

  return (
    <div className="site-token-buys">
      <h3 className="site-h3">{TOKEN_BUYS.heading}</h3>
      <p className="site-lead">{TOKEN_BUYS.subline}</p>
      <div className="site-token-grid">
        <div className="site-token-area-image">
          <RateCard table={TOKEN_BUYS.imageAds} signupUrl={signupUrl} tone="blue" icon={Image} />
        </div>
        <IncludedCard included={TOKEN_BUYS.included} />
        <div className="site-token-area-video">
          <RateCard table={TOKEN_BUYS.videoAds} notes={videoNotes} signupUrl={signupUrl} tone="violet" icon={VideoCamera} />
        </div>
        <div className="site-token-area-topups">
          <TopUpsCard topUps={TOKEN_BUYS.topUps} signupUrl={signupUrl} />
        </div>
        <div className="site-token-area-upscale">
          <UpscaleCard upscale={TOKEN_BUYS.videoUpscale} signupUrl={signupUrl} />
        </div>
      </div>
    </div>
  )
}
