import {
  Buildings,
  Crosshair,
  FilmSlate,
  Handshake,
  Rows,
  ShieldCheck,
  Storefront,
  UsersThree,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import type { IconWeight } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { SplitHero } from '../components/site/SplitHero'
import { SplitTitle } from '../components/site/SplitTitle'
import { PrimaryLink, SecondaryLink } from '../components/site/Buttons'
import { IconTile, toneAt } from '../components/site/IconTile'
import { Stage } from '../components/site/Stage'
import { ClosingCta } from '../components/site/ClosingCta'
import { CostChart } from '../components/partners/CostChart'
import { InterestForm } from '../components/partners/InterestForm'
import { MotionVideo } from '../components/partners/MotionVideo'
import { getSignupUrl } from '../lib/appUrl'

const TITLE = 'AdRender for Agencies — Partner With Us'
const DESCRIPTION =
  'AdRender for agencies and marketing teams: hundreds of on-brand image and video ads per client, built from 100M+ real ads. Use it in-house, offer it to clients, or talk to us about a partnership.'

type Icon = ComponentType<{ className?: string; weight?: IconWeight; size?: number }>

const PROBLEM = [
  { value: '80–150', label: 'new ads a week for an agency with 10 growing clients' },
  { value: '$100–$250+', label: 'per static ad when an agency designs it' },
  { value: '≈ $0.10', label: 'per image ad in AdRender on a monthly plan' },
]

const FEATURES: { icon: Icon; title: string; body: string }[] = [
  {
    icon: Buildings,
    title: 'A brand for every client',
    body: 'Each client gets its own brand with logo, colours, fonts, products and ad copy, pulled in from their store or website.',
  },
  {
    icon: UsersThree,
    title: 'Team workspaces',
    body: 'Invite your team, share brands and ads, and keep each workspace’s tokens in one place.',
  },
  {
    icon: Rows,
    title: 'Hundreds of ads at once',
    body: 'Pick dozens of proven templates and render them all for a client in one go, in every size you need.',
  },
  {
    icon: FilmSlate,
    title: 'Image and video',
    body: 'Static ads and video ads from the same place, built on ads that are already running.',
  },
  {
    icon: Crosshair,
    title: 'Track competitor brands',
    body: 'Follow the brands your clients compete with and get notified about their new ads.',
  },
  {
    icon: Storefront,
    title: 'Shopify and websites',
    body: 'Connect a Shopify store or paste a website address to bring in products and brand details.',
  },
]

const WAYS: { icon: Icon; title: string; body: string; link: { href: string; label: string; internal?: boolean } }[] = [
  {
    icon: Rows,
    title: 'Use it in-house',
    body: 'Run your clients’ ad production on AdRender. The Pro plan is built for agencies and freelancers, and Scale is there when volume grows.',
    link: { href: '/#pricing', label: 'See plans', internal: true },
  },
  {
    icon: Handshake,
    title: 'Build a partner deal',
    body: 'Recommend AdRender to your clients or your audience, and we’ll shape a deal around it: volume, tokens or pricing. Every deal is agreed in writing.',
    link: { href: '#partner-form', label: 'Tell us your idea' },
  },
  {
    icon: ShieldCheck,
    title: 'Earn as an affiliate',
    body: 'Share your link and earn commission for up to 12 months per subscriber, or run a split share campaign with your own offers.',
    link: { href: '/affiliates', label: 'Affiliate program', internal: true },
  },
]

export function PartnersPage() {
  const signupUrl = getSignupUrl()

  return (
    <>
      <PageMeta title={TITLE} description={DESCRIPTION} path="/partners" />
      <SplitHero
        lead="Partner with AdRender."
        rest="Built for agencies and marketing teams."
        aside={
          <p className="site-lead">
            Your clients need new ads every week. AdRender turns 100M+ real ads into on-brand image and video ads for
            each client, hundreds at a time. Use it for your own work, offer it to your clients, or build a
            partnership with us.
          </p>
        }
        actions={
          <div className="pp-actions">
            <PrimaryLink href="#partner-form">Talk to us</PrimaryLink>
            <SecondaryLink href={signupUrl}>Try it free</SecondaryLink>
          </div>
        }
        note={<p className="site-meta">Free plan, no card needed. No watermarks on any plan.</p>}
        stage={<MotionVideo src="/ads/partners-pitch" title="AdRender for agencies video" />}
      />

      <section className="pp-slab is-blue">
        <div className="site-column">
          <SplitTitle as="h2" className="pp-slab-title" lead="The weekly ad treadmill." rest="Every client, every week." />
          <p className="pp-slab-lead">
            Ads wear out in days. Brands that spend on Meta and TikTok now test new ads every week, and every client
            adds to the pile. Designing each one by hand doesn&apos;t scale.
          </p>
          <div className="pp-rules">
            {PROBLEM.map((item) => (
              <div key={item.value} className="pp-rule">
                <p className="pp-rule-value">{item.value}</p>
                <p className="pp-rule-label">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="pp-slab-note">
            Weekly volume and agency prices from 2026 industry benchmarks and design price guides. AdRender: 1 token
            per 1K image ad; token price depends on the plan.
          </p>
        </div>
      </section>

      <section className="site-section">
        <div className="site-column pp-two">
          <div>
            <SplitTitle as="h2" lead="Same output." rest="A fraction of the cost." />
            <p className="site-lead" style={{ marginTop: 16 }}>
              Here is what about 87 static ads a month costs one client. With AdRender, the money you used to spend on
              production goes into more tests, more clients, or your margin.
            </p>
          </div>
          <Stage padding="md">
            <CostChart />
          </Stage>
        </div>
      </section>

      <section className="site-section has-rule">
        <div className="site-column">
          <SplitTitle as="h2" lead="What your team gets." rest="One tool. Only ads." />
          <p className="site-lead" style={{ marginTop: 12, maxWidth: '40em' }}>
            AdRender does one thing: it makes ads. No bloated suite to learn, no prompting or design skills needed.
          </p>
          <div className="site-card-grid cols-3" style={{ marginTop: 28 }}>
            {FEATURES.map((item, index) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="site-plan">
                  <IconTile tone={toneAt(index)} size={32}>
                    <Icon size={16} />
                  </IconTile>
                  <h3>{item.title}</h3>
                  <p className="site-body">{item.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pp-slab is-orange">
        <div className="site-column">
          <SplitTitle as="h2" className="pp-slab-title" lead="Three ways to work with us." rest="Pick one, or all three." />
          <div className="pp-ways">
            {WAYS.map((way) => {
              const Icon = way.icon
              return (
                <article key={way.title} className="pp-way">
                  <span className="pp-way-icon" aria-hidden>
                    <Icon size={22} />
                  </span>
                  <h3>{way.title}</h3>
                  <p>{way.body}</p>
                  {way.link.internal ? (
                    <Link className="pp-way-link" to={way.link.href}>
                      {way.link.label} →
                    </Link>
                  ) : (
                    <a className="pp-way-link" href={way.link.href}>
                      {way.link.label} →
                    </a>
                  )}
                </article>
              )
            })}
          </div>
          <p className="pp-slab-note">
            Partners who promote AdRender say so clearly in their posts and videos, for example “AdRender partner”.
          </p>
        </div>
      </section>

      <section className="site-section" id="partner-form">
        <div className="site-column contact-split">
          <div>
            <SplitTitle as="h2" lead="Let’s talk." rest="Tell us about your team." />
            <p className="site-lead" style={{ marginTop: 12 }}>
              How many clients you run ads for, what you make now, and what a good partnership looks like to you. We
              reply within 24 hours.
            </p>
            <p className="site-body" style={{ marginTop: 20 }}>
              You can also talk to us through the customer service chat or send us an email at{' '}
              <a href="mailto:info@adrender.app">info@adrender.app</a>.
            </p>
          </div>
          <Stage>
            <InterestForm
              topic="Partners"
              withCompany
              messageLabel="Your team and your idea"
              submitLabel="Send to AdRender"
            />
          </Stage>
        </div>
      </section>

      <ClosingCta
        lead="See it on a real client."
        sentence="Create a free account, add one client's website, and render your first ads in minutes."
        href={signupUrl}
        label="Start free"
        note="No card needed."
      />
    </>
  )
}
