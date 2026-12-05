/**
 * Customer reviews shown on the homepage. All are 5-star ratings supplied by Mark (Dec 5, 2026).
 * Each company's logo is `public/reviews/<logo>.svg`, built from the logo on the company's own site.
 */
export type Review = {
  company: string
  /** Company website, linked from the card. */
  domain: string
  /** File name (no extension) in public/reviews/. */
  logo: string
  name: string
  title: string
  rating: 1 | 2 | 3 | 4 | 5
  quote: string
}

export const REVIEWS: readonly Review[] = [
  {
    company: 'MailKite',
    domain: 'mailkite.dev',
    logo: 'mailkite',
    name: 'Ryan Caldwell',
    title: 'CMO',
    rating: 5,
    quote:
      "Email infrastructure isn't exactly exciting to look at, so our ads always struggled. AdRender helped us turn 'send email with one API call' into ads that actually stop developers scrolling. We went from one campaign a month to testing new ads every week.",
  },
  {
    company: 'AnyOAuth',
    domain: 'anyoauth.com',
    logo: 'anyoauth',
    name: 'Priya Raman',
    title: 'Growth Lead',
    rating: 5,
    quote:
      "I'm basically a one-person marketing team. Explaining 'sign-in your coding agent sets up for you' in a single image is hard, and AdRender gave me a bunch of angles I hadn't thought of. A couple of them are now our best-performing ads.",
  },
  {
    company: 'Chatic',
    domain: 'chatic.ai',
    logo: 'chatic',
    name: 'Megan Foster',
    title: 'Director of Marketing',
    rating: 5,
    quote:
      'Our buyers are agencies, so our ads have to look as good as the sites they build. AdRender keeps everything on-brand without me redoing every layout. My team spends less time in design tools and more time talking to studios.',
  },
  {
    company: 'Pensec',
    domain: 'pensec.app',
    logo: 'pensec',
    name: 'Daniel Ortiz',
    title: 'Senior Director of Marketing',
    rating: 5,
    quote:
      'In security, credibility is everything. Our audience is CISOs and compliance leads, and anything that looks cheap costs us. AdRender lets us produce clean, professional creative quickly while we keep full control of the message. It has reduced our reliance on agencies for routine campaigns.',
  },
  {
    company: 'InstaX',
    domain: 'instax.ai',
    logo: 'instax',
    name: 'Sofia Marquez',
    title: 'Influencer Marketing Manager',
    rating: 5,
    quote:
      'We sell AI influencers, so our own ads have to look amazing, lol. I make TikTok and Insta versions in about ten minutes now. Creators keep DMing us asking who made them.',
  },
  {
    company: 'SendHog',
    domain: 'sendhog.com',
    logo: 'sendhog',
    name: 'Tom Hendricks',
    title: 'Head of Marketing',
    rating: 5,
    quote:
      "We're a team of engineers selling to engineers, and nobody here wanted to design ads. AdRender made it simple enough that we just do it now. The biggest change is consistency: ads go out every week, not whenever someone has spare time.",
  },
  {
    company: 'Shipherd',
    domain: 'shipherd.app',
    logo: 'shipherd',
    name: 'Ratu Manasa',
    title: 'Marketing',
    rating: 5,
    quote:
      'Running social and email acquisition for a multi-project developer workspace means we need fresh creative constantly. AdRender lets us spin up polished, on-brand ads in a fraction of the time it used to take, making it easy to test different hooks across channels without bottlenecking design.',
  },
]
