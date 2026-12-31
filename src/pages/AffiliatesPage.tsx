import { ChartBar, ChatCircle, Gift, Infinity as InfinityIcon, Link as LinkIcon, VideoCamera } from '@phosphor-icons/react'
import { PageMeta } from '../components/PageMeta'
import { APP_BASE, getSignupUrl } from '../lib/appUrl'
import { useAppUrl } from '../hooks/useAppUrl'
import { SplitHero } from '../components/site/SplitHero'
import { StatRow } from '../components/site/StatRow'
import { NumberedStory } from '../components/site/NumberedStory'
import { CheckCaption } from '../components/site/CheckCaption'
import { FaqTwoColumn } from '../components/site/FaqTwoColumn'
import { ClosingCta } from '../components/site/ClosingCta'
import { PrimaryLink } from '../components/site/Buttons'
import { IconTile, toneAt } from '../components/site/IconTile'
import { SplitTitle } from '../components/site/SplitTitle'
import { Stage } from '../components/site/Stage'
import { SplitShareCalculator, EXAMPLE_POOL } from '../components/partners/SplitShareCalculator'
import { CostChart } from '../components/partners/CostChart'
import { InterestForm } from '../components/partners/InterestForm'
import { PitchVideo } from '../components/partners/PitchVideo'
import type { ComponentType } from 'react'
import type { IconWeight } from '@phosphor-icons/react'

const SITE_URL = 'https://adrender.app'

const TITLE = 'AdRender Affiliate Program — Earn 50% Commission'
const DESCRIPTION =
  'Join the AdRender affiliate program. 50% commission on referred subscribers through January 31, 2027, and your customers get 50% off their first month. Real-time dashboard, biweekly payouts, no cap.'

const PERKS: {
  icon: ComponentType<{ className?: string; weight?: IconWeight; size?: number }>
  title: string
  body: string
}[] = [
  { icon: InfinityIcon, title: 'No earnings cap', body: 'No limit on referrals or how much you can earn.' },
  { icon: ChartBar, title: 'Real-time dashboard', body: 'Track clicks, signups, and earnings as they happen.' },
  { icon: ChatCircle, title: 'Private Discord', body: 'Access a private community built for AdRender affiliates.' },
  { icon: Gift, title: 'Leaderboard prizes', body: 'Top performers earn prizes on top of standard commission.' },
  {
    icon: LinkIcon,
    title: 'Simple tracking',
    body: 'Share your referral link or code. A link counts for 60 days after the last click, and it stays with the customer’s account once they sign up.',
  },
  {
    icon: VideoCamera,
    title: 'Make your promos with AdRender',
    body: 'Use the platform itself to render UGC-style videos promoting your link — no separate video tool, no extra cost.',
  },
]

const PAYOUTS = [
  'Commission is calculated on what each referred subscriber pays, after a 5% service fee.',
  'Monthly subscribers: commission paid every billing cycle, for up to 12 months per referral.',
  'Yearly subscribers: commission paid once, on that single yearly payment (it already covers 12 months).',
  'Payouts run every 2 weeks.',
  'You’re paid through Stripe. The minimum payout is $50.',
  'First payout begins after the subscriber’s first month is complete.',
]

const SPLIT_RULES = [
  { value: 'Up to 50%', label: 'off for your customer, on their first month of a monthly plan' },
  { value: '20% or more', label: 'for you, every month for up to 12 months. It never goes below 20%' },
  { value: 'Your offers', label: 'make as many as you like, each with its own name, dates and limit' },
]

const OFFERS = [
  {
    tone: 'blue' as const,
    title: 'Lead with the discount',
    discount: 50,
    angle: 'For cold audiences who need a reason to try it today.',
  },
  {
    tone: 'violet' as const,
    title: 'Meet in the middle',
    discount: 35,
    angle: 'For a newsletter or community that likes a fair deal.',
  },
  {
    tone: 'orange' as const,
    title: 'Keep more',
    discount: 20,
    angle: 'For warm followers who already trust your picks.',
  },
]

const FAQ = [
  {
    q: 'What is a split share campaign?',
    a: 'A campaign type in the AdRender affiliate program. For a set period, AdRender gives you a pool, for example 70%. You split it between your customer’s first-month discount (up to 50%) and your own commission (never below 20%). You can create several offers from the same pool and run your own limited-time deals, as long as they end within the campaign period.',
  },
  {
    q: 'How is commission calculated?',
    a: 'Commission is a share of what each referred subscriber pays, after a 5% service fee — not of the full list price.',
  },
  {
    q: 'How long do I earn on a referral?',
    a: 'For monthly subscribers, commission is paid every billing cycle for up to 12 months per referral. For yearly subscribers, commission is paid once on that single yearly payment, since it already covers 12 months.',
  },
  {
    q: 'How long does the customer’s discount last?',
    a: 'The discount from your code applies to the customer’s first month on a monthly plan. Yearly plans are not discounted, but your link still earns commission on the yearly payment.',
  },
  {
    q: 'How long does my referral link count?',
    a: 'Your link is any adrender.app page with ?ref= and your code added. A purchase counts for you when the customer pays within 60 days of last clicking your link. Once they sign up, the link is saved on their account, so it still counts if they pay later on another device. If they click links from more than one affiliate, the last link clicked before they first pay counts.',
  },
  {
    q: 'What if a customer uses my link but types a different code?',
    a: 'A code the customer types at checkout counts over any link. Sharing your code alongside your link helps, especially in the UK, the EEA and Switzerland, where the link is only remembered in the browser if the visitor accepts marketing cookies. If they don’t accept, the link still counts when they sign up during that same visit.',
  },
  {
    q: 'Which purchases don’t earn commission?',
    a: 'Plans billed through the Shopify app and AppSumo licences. You also don’t earn on your own purchases: your own account, an account you own, or a payment card your account uses. Clicks and sign-ups still show in your stats.',
  },
  {
    q: 'Do founding seats earn commission?',
    a: 'Yes. $30 for each Solo seat and $60 for each Growth seat, paid once, when the customer comes through your referral link. Founding seat checkout doesn’t take codes.',
  },
  {
    q: 'When do payouts start?',
    a: 'Payouts run every 2 weeks. Your first payout begins after the subscriber’s first month is complete. You’re paid through Stripe, and the minimum payout is $50.',
  },
  {
    q: 'What happens after January 31, 2027?',
    a: 'New campaigns will vary after that date, but no standard campaign will ever pay less than 20% commission. AdRender sets the pool for each split share campaign period, and the pool can change from one campaign to the next.',
  },
]

export function AffiliatesPage() {
  const appUrl = useAppUrl()
  const signupUrl = getSignupUrl()

  return (
    <>
      <PageMeta title={TITLE} description={DESCRIPTION} path="/affiliates" />
      <SplitHero
        lead="Earn with AdRender"
        aside={
          <p className="site-lead">
            Refer subscribers and earn a share of what they pay — 50% through January 31, 2027. You&apos;re not just earning commission — you&apos;re getting the tool. Use AdRender itself to
            render on-brand UGC-style videos and ads promoting your link, in minutes, with the exact same renderer
            you&apos;re recommending to everyone else.
          </p>
        }
        actions={<PrimaryLink href={signupUrl}>Sign up to become an affiliate</PrimaryLink>}
        note={<p className="site-meta">Already have an account? Apply under Profile → Affiliate in the app.</p>}
        stage={<PitchVideo />}
      />

      <section className="site-section has-rule">
        <div className="site-column">
          <h2 className="site-h2">Clear rates. No fine print surprises.</h2>
          <div style={{ marginTop: 28 }}>
            <StatRow
              items={[
                {
                  value: '50%',
                  label: 'commission on every subscriber who joins through January 31, 2027. Their rate stays at 50% for up to 12 monthly payments.',
                },
                {
                  value: '20%+',
                  label: 'minimum on standard campaigns after that date.',
                },
              ]}
            />
          </div>
          <h3 className="site-h3" style={{ marginTop: 36 }}>
            Payout terms
          </h3>
          <div className="site-checks" style={{ marginTop: 12 }}>
            {PAYOUTS.map((item) => (
              <CheckCaption key={item} lead={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="pp-slab is-violet" id="split-share">
        <div className="site-column">
          <p className="pp-eyebrow">Only at AdRender</p>
          <SplitTitle as="h2" className="pp-slab-title" lead="Split share." rest="You set the deal." />
          <p className="pp-slab-lead">
            Most affiliate programs hand you one code with one fixed offer. With split share, AdRender gives you a
            pool for a campaign period. You decide how much goes to your customer as a discount and how much you keep
            as commission. Then you test it, change it, and run more than one at a time.
          </p>
          <div className="pp-rules">
            {SPLIT_RULES.map((rule) => (
              <div key={rule.value} className="pp-rule">
                <p className="pp-rule-value">{rule.value}</p>
                <p className="pp-rule-label">{rule.label}</p>
              </div>
            ))}
          </div>
          <div className="pp-paper">
            <p className="pp-paper-title">Try it with a {EXAMPLE_POOL}% pool</p>
            <SplitShareCalculator />
          </div>
          <p className="pp-slab-note">
            Split share campaigns are paused during the New Year's sale, through January 31, 2027. The calculator uses a {EXAMPLE_POOL}% pool as an example. AdRender sets the pool for each campaign period, and it can change.
          </p>
        </div>
      </section>

      <section className="pp-slab is-ink">
        <div className="site-column">
          <SplitTitle as="h2" className="pp-slab-title" lead="One pool." rest="Three ways to play it." />
          <p className="pp-slab-lead">
            Every offer has its own name, start and end dates, and an optional limit on how many people can use it.
            Run all three at once and see which one your audience answers.
          </p>
          <div className="pp-offers">
            {OFFERS.map((offer) => (
              <article key={offer.title} className={`pp-offer is-${offer.tone}`}>
                <p className="pp-offer-title">{offer.title}</p>
                <div className="pp-offer-split">
                  <div>
                    <p className="pp-offer-num">{offer.discount}%</p>
                    <p className="pp-offer-small">off month one</p>
                  </div>
                  <div>
                    <p className="pp-offer-num">{EXAMPLE_POOL - offer.discount}%</p>
                    <p className="pp-offer-small">for you, 12 months</p>
                  </div>
                </div>
                <p className="pp-offer-angle">{offer.angle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-column pp-two">
          <div>
            <SplitTitle as="h2" lead="Easy to recommend." rest="The numbers do the talking." />
            <p className="site-lead" style={{ marginTop: 16 }}>
              Brands running Meta and TikTok ads need fresh ads every week. Paying a designer or an agency for each
              one adds up fast. AdRender starts from 100M+ real ads, adds the customer&apos;s brand, and renders
              hundreds of image and video ads at once. There&apos;s a free plan with no card needed, so your
              audience can try it before they pay.
            </p>
          </div>
          <Stage padding="md">
            <CostChart />
          </Stage>
        </div>
      </section>

      <section className="site-section has-rule">
        <div className="site-column">
          <h2 className="site-h2">Built for serious affiliates</h2>
          <div className="site-card-grid cols-3" style={{ marginTop: 28 }}>
            {PERKS.map((perk, index) => {
              const Icon = perk.icon
              return (
                <article key={perk.title} className="site-plan">
                  <IconTile tone={toneAt(index)} size={32}>
                    <Icon size={16} />
                  </IconTile>
                  <h3>{perk.title}</h3>
                  <p className="site-body">{perk.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="site-section has-rule">
        <div className="site-column">
          <h2 className="site-h2">Three steps to get started</h2>
          <div style={{ marginTop: 28 }}>
            <NumberedStory
              sticky={false}
              steps={[
                {
                  id: 'affiliate-account',
                  indexLabel: 'Create an account',
                  title: 'Create an account',
                  body: (
                    <>
                      Go to <a href={appUrl}>{APP_BASE}</a> (or <a href={SITE_URL}>{SITE_URL}</a>) and create an
                      account.
                    </>
                  ),
                },
                {
                  id: 'affiliate-apply',
                  indexLabel: 'Apply in your profile',
                  title: 'Apply in your profile',
                  body: 'Go to Profile → Affiliate and submit your application.',
                },
                {
                  id: 'affiliate-share',
                  indexLabel: 'Get approved and start sharing',
                  title: 'Get approved and start sharing',
                  body: (
                    <>
                      Approval usually takes less than a day. Once approved, your affiliate dashboard is available
                      inside <a href={appUrl}>app.adrender.app</a>, where you can also launch split share campaigns.
                      Check your spam folder for the approval email, or just log back in to confirm.
                    </>
                  ),
                },
              ]}
            />
          </div>
          <div style={{ marginTop: 24 }}>
            <PrimaryLink href={signupUrl}>Create your account</PrimaryLink>
          </div>
        </div>
      </section>

      <section className="site-section has-rule">
        <div className="site-column">
          <FaqTwoColumn items={FAQ} title="Common questions" />
        </div>
      </section>

      <section className="site-section has-rule" id="affiliate-questions">
        <div className="site-column contact-split">
          <div>
            <SplitTitle as="h2" lead="Questions first?" rest="Ask us before you apply." />
            <p className="site-lead" style={{ marginTop: 12 }}>
              Want to talk through a campaign idea, your audience, or how split share would work for you? Send a
              note and we&apos;ll reply within 24 hours.
            </p>
            <p className="site-body" style={{ marginTop: 20 }}>
              You can also talk to us through the customer service chat or send us an email at{' '}
              <a href="mailto:info@adrender.app">info@adrender.app</a>.
            </p>
          </div>
          <Stage>
            <InterestForm topic="Affiliates" />
          </Stage>
        </div>
      </section>

      <ClosingCta
        lead="Ready to start earning?"
        sentence="Create an account at app.adrender.app, then apply under Profile → Affiliate. The 50% commission rate runs through January 31, 2027."
        href={signupUrl}
        label="Sign up at app.adrender.app"
        note="Prefer the marketing site first? Visit adrender.app."
      />
    </>
  )
}
