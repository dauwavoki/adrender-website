import type { CSSProperties } from 'react'

/** The ad pack blocks a guide can hold: the brand, a template plus a product next to the finished ad, and a row of ads. Used by guideMarkdown. */

type FenceRow = { key: string; value: string }

/** "key: value" lines. A key may repeat (product, ad). */
function fenceRows(source: string): FenceRow[] {
  return source
    .split(/\r?\n/)
    .map((line) => /^([A-Za-z][\w -]*):\s*(.*)$/.exec(line.trim()))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => ({ key: match[1].trim().toLowerCase(), value: match[2].trim() }))
}

const rowValue = (rows: FenceRow[], key: string) => rows.find((row) => row.key === key)?.value ?? ''

/** "url | alt text" or, while the picture is still to come, just the alt text. */
function picture(value: string): { src: string; alt: string } {
  const [first = '', ...rest] = value.split('|').map((part) => part.trim())
  return /^(https:\/\/|\/)/.test(first) ? { src: first, alt: rest.join(' ') } : { src: '', alt: first }
}

function AdTile({ value, waiting }: { value: string; waiting: string }) {
  const { src, alt } = picture(value)
  return src ? (
    <a className="ad-tile" href={src} target="_blank" rel="noopener noreferrer">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </a>
  ) : (
    <div className="ad-tile ad-tile--waiting">
      <span>{waiting}</span>
      {alt ? <small>{alt}</small> : null}
    </div>
  )
}

/**
 * The brand an ad pack was made with. `product` repeats. Pictures are "url | alt"; with no url the tile says what is missing.
 *
 *   ```brandkit
 *   name: Brand name
 *   logo: /ad-packs/x/logo.png | Brand logo
 *   colors: #112233, #ffcc00
 *   product: /ad-packs/x/dress.jpg | Wrap dress
 *   ```
 */
export function BrandKit({ source }: { source: string }) {
  const rows = fenceRows(source)
  const name = rowValue(rows, 'name')
  const colors = rowValue(rows, 'colors')
    .split(',')
    .map((color) => color.trim())
    .filter((color) => /^#[0-9a-f]{3,8}$/i.test(color))
  return (
    <figure className="blog-figure brand-kit">
      <div className="brand-kit-row">
        <AdTile value={rowValue(rows, 'logo')} waiting="Logo" />
        {rows
          .filter((row) => row.key === 'product')
          .map((row) => (
            <AdTile key={row.value} value={row.value} waiting="Product photo" />
          ))}
      </div>
      {colors.length > 0 ? (
        <div className="brand-kit-colors" role="img" aria-label={`Brand colors: ${colors.join(', ')}`}>
          {colors.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </div>
      ) : null}
      <figcaption>
        {name ? `What we connected for ${name}: logo, colors and product pictures.` : 'What we connected: logo, colors and product pictures.'}
      </figcaption>
    </figure>
  )
}

/**
 * One ad template plus the product, and the ad made from them. `product` may repeat, or be left out.
 *
 *   ```pair
 *   id: WOM-1
 *   template: https://... | What the template looks like
 *   product: /ad-packs/x/gown.webp | What the product is
 *   output: /ad-packs/x/wom-1.jpg | What the finished ad shows
 *   ```
 *
 * No template picked yet: write `find:` with the search words instead of a url.
 */
export function AdPair({ source }: { source: string }) {
  const rows = fenceRows(source)
  const id = rowValue(rows, 'id')
  const find = rowValue(rows, 'find')
  const products = rows.filter((row) => row.key === 'product')
  return (
    <figure className="blog-figure ad-pair" data-pair-id={id}>
      <div className={products.length > 0 ? 'ad-pair-row ad-pair-row--product' : 'ad-pair-row'}>
        <div className="ad-pair-template">
          <AdTile value={rowValue(rows, 'template')} waiting={find ? `Template to pick. Search: ${find}` : 'Template to pick'} />
          <p>The template</p>
        </div>
        {products.length > 0 ? (
          <>
            <span className="ad-pair-sign" aria-hidden="true">
              +
            </span>
            <div className="ad-pair-product">
              {products.map((row) => (
                <AdTile key={row.value} value={row.value} waiting="Product picture goes here" />
              ))}
              <p>Our product</p>
            </div>
            <span className="ad-pair-sign ad-pair-sign--equals" aria-hidden="true">
              =
            </span>
          </>
        ) : null}
        <div className="ad-pair-output">
          <AdTile value={rowValue(rows, 'output')} waiting={`Finished ad goes here${id ? ` (${id})` : ''}`} />
          <p>The finished ad</p>
        </div>
      </div>
    </figure>
  )
}

/** Finished ads side by side. `ad` repeats: "url | alt". `shape: portrait` = 4:5 tiles (the default is 9:16). `caption` is optional. */
export function AdSet({ source }: { source: string }) {
  const rows = fenceRows(source)
  const caption = rowValue(rows, 'caption')
  return (
    <figure className={rowValue(rows, 'shape') === 'portrait' ? 'blog-figure ad-set ad-set--portrait' : 'blog-figure ad-set'}>
      <div className="ad-set-row">
        {rows
          .filter((row) => row.key === 'ad')
          .map((row, index) => (
            <AdTile key={`${index}-${row.value}`} value={row.value} waiting="Finished ad" />
          ))}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

/**
 * One ad in several sizes, every picture in its real shape. `row` starts a new line; `ad` repeats: "url | alt | label | width x height".
 *
 *   ```adsizes
 *   row: 1
 *   ad: /ad-packs/x/size-9x16.webp | Necklace ad, tall | 9:16 | 1080x1920
 *   caption: One template, one product, one render.
 *   ```
 */
export function AdSizes({ source }: { source: string }) {
  const rows = fenceRows(source)
  const caption = rowValue(rows, 'caption')
  const lines: string[][] = []
  for (const row of rows) {
    if (row.key === 'row' || (row.key === 'ad' && lines.length === 0)) lines.push([])
    if (row.key === 'ad') lines[lines.length - 1].push(row.value)
  }
  return (
    <figure className="blog-figure ad-sizes">
      {lines.map((line, index) => (
        <div className="ad-sizes-row" key={index}>
          {line.map((value) => {
            const [src = '', alt = '', label = '', size = ''] = value.split('|').map((part) => part.trim())
            const [width, height] = size.split('x').map(Number)
            const ratio = width > 0 && height > 0 ? width / height : 1
            return (
              <div className="ad-size" key={src} style={{ '--ratio': ratio } as CSSProperties}>
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={alt} width={width || undefined} height={height || undefined} loading="lazy" decoding="async" />
                </a>
                <p>{label}</p>
              </div>
            )
          })}
        </div>
      ))}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
