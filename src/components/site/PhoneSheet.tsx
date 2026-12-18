import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CaretDown, X } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'
import { blogIndexPath } from '../../data/blog'
import { comparisonPath, comparisons } from '../../data/comparisons'
import { guidePath, guidesByCategory } from '../../data/guides'
import { solutionPath, solutions } from '../../data/solutions'
import { COMPANY_LINKS, PRODUCT_BRAND, PRODUCT_MAKE, SHOW_GUIDES_IN_MENUS } from './navData'
import { ThemePill } from './ThemeToggle'

type SheetLink = { to: string; label: string; small?: boolean }
type SheetHeading = { heading: string }
type SheetItem = SheetLink | SheetHeading
type SheetGroup = { id: string; label: string; links: SheetItem[] }

/** Always-visible rows at the top of the phone menu (Mark, Dec 2 2026). Everything else sits in a dropdown. */
const TOP_LINKS: SheetLink[] = [
  { to: '/#pricing', label: 'Pricing' },
  { to: '/#features', label: 'Features' },
  { to: blogIndexPath(), label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/tutorials', label: 'Tutorials' },
  { to: '/tools', label: 'Free Tools' },
  ...(SHOW_GUIDES_IN_MENUS ? [{ to: '/guides', label: 'Guides' }] : []),
]

const TOP_PATHS = new Set(TOP_LINKS.map((link) => link.to))

const groups: SheetGroup[] = [
  {
    id: 'product',
    label: 'Product',
    links: [
      ...PRODUCT_MAKE.concat(PRODUCT_BRAND)
        .filter((item) => !TOP_PATHS.has(item.to))
        .map((item) => ({ to: item.to, label: item.title })),
      { to: '/about', label: 'Feature tour' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    links: [
      { to: '/solutions', label: 'All solutions' },
      ...solutions.map((item) => ({ to: solutionPath(item.slug), label: item.navLabel })),
    ],
  },
  {
    id: 'compare',
    label: 'Compare',
    links: [
      { to: blogIndexPath('comparisons'), label: 'All comparisons' },
      ...comparisons.map((item) => ({ to: comparisonPath(item.slug), label: item.competitor })),
    ],
  },
  {
    // Published guides only, grouped by category (Mark, Dec 18 2026: guides live under Solutions).
    id: 'guides',
    label: 'Guides',
    links: [
      { to: '/guides', label: 'All guides' },
      ...guidesByCategory().flatMap((group): SheetItem[] => [
        { heading: group.category },
        ...group.guides.map((guide) => ({ to: guidePath(guide.slug), label: guide.title, small: true })),
      ]),
    ],
  },
  {
    id: 'company',
    label: 'Company',
    links: COMPANY_LINKS.filter((link) => !TOP_PATHS.has(link.to)).map((link) => ({ to: link.to, label: link.label })),
  },
]

type PhoneSheetProps = {
  onClose: () => void
  signInHref: string
  /** Kept for the caller; Start free stays in the phone header. */
  signupHref: string
  /** Signed in to the app on this device: the link reads Open app. */
  signedIn?: boolean
}

export function PhoneSheet({ onClose, signInHref, signedIn = false }: PhoneSheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  // Portal to <body>: the header's backdrop blur would otherwise trap this fixed panel inside the 64px bar.
  return createPortal(
    <div className="site-sheet" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" className="site-sheet-backdrop" aria-label="Close menu" onClick={onClose} />
      <div className="site-sheet-panel">
        <div className="site-sheet-head">
          <span className="site-logo">Menu</span>
          <span className="site-sheet-head-actions">
            <ThemePill />
            <button ref={closeRef} type="button" className="site-icon-btn" aria-label="Close menu" onClick={onClose}>
              <X size={18} />
            </button>
          </span>
        </div>
        <div className="site-sheet-body">
          {TOP_LINKS.map((link) =>
            link.to.startsWith('/#') ? (
              <a key={link.to} className="site-sheet-link" href={link.to} onClick={onClose}>
                {link.label}
              </a>
            ) : (
              <NavLink key={link.to} className="site-sheet-link" to={link.to} onClick={onClose}>
                {link.label}
              </NavLink>
            ),
          )}

          {groups.map((group) => {
            const isOpen = open === group.id
            const panelId = `site-sheet-group-${group.id}`
            return (
              <div key={group.id} className="site-sheet-group" data-open={isOpen || undefined}>
                <button
                  type="button"
                  className="site-sheet-link site-sheet-toggle"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : group.id)}
                >
                  {group.label}
                  <CaretDown size={16} className="site-sheet-caret" aria-hidden="true" />
                </button>
                <div id={panelId} className="site-sheet-drop" inert={!isOpen || undefined}>
                  <div className="site-sheet-drop-inner">
                    {group.links.map((link) =>
                      'heading' in link ? (
                        <p key={`h-${link.heading}`} className="site-sheet-sublabel">
                          {link.heading}
                        </p>
                      ) : link.to.startsWith('/#') ? (
                        <a key={link.to} className="site-sheet-sublink" href={link.to} onClick={onClose}>
                          {link.label}
                        </a>
                      ) : (
                        <NavLink
                          key={link.to}
                          className={link.small ? 'site-sheet-sublink site-sheet-sublink-small' : 'site-sheet-sublink'}
                          to={link.to}
                          end={link.to === '/guides' || undefined}
                          onClick={onClose}
                        >
                          {link.label}
                        </NavLink>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          <a className="site-sheet-link site-sheet-signin" href={signInHref} onClick={onClose}>
            {signedIn ? 'Open app' : 'Sign in'}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}
