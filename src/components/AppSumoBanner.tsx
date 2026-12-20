import { ArrowUpRight } from '@phosphor-icons/react'
import { appsumo } from '../data/appsumo'

/** Full-width AppSumo deal row in AppSumo's own colours. The wordmark is text, not their logo file. */
export function AppSumoBanner() {
  if (!appsumo.show) return null

  return (
    <aside className="site-appsumo" aria-label="AdRender on AppSumo">
      <a className="site-appsumo-link" href={appsumo.href} target="_blank" rel="noopener">
        <span className="site-appsumo-glow" aria-hidden="true" />
        <span className="site-appsumo-copy">
          <span className="site-appsumo-mark">
            <span className="site-appsumo-word">AppSumo</span>
            <span className="site-appsumo-divider" aria-hidden="true" />
            <span className="site-appsumo-program">{appsumo.program}</span>
            <span className="site-appsumo-live">
              <span className="site-appsumo-dot" aria-hidden="true" />
              Live now
            </span>
          </span>
          <span className="site-appsumo-title">{appsumo.title}</span>
          <span className="site-appsumo-body">{appsumo.body}</span>
        </span>
        <span className="site-appsumo-cta">
          {appsumo.cta}
          <ArrowUpRight size={18} weight="bold" aria-hidden />
          <span className="sr-only"> (opens AppSumo in a new tab)</span>
        </span>
      </a>
    </aside>
  )
}
