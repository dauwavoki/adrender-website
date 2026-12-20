/**
 * The closing card of each tutorial shows one quote from the app's Home page quotes
 * (Supabase `home_quotes`, picked Dec 2 2026 for being funny). One per tutorial, none repeated.
 * A tutorial missing here gets the fallback.
 */
export type ClosingQuote = { text: string; by: string }

const QUOTES: Record<string, ClosingQuote> = {
  intro: { text: 'Remember when making a video ad took a week? Neither do we.', by: 'Time Traveler' },
  'must-do-setup': { text: 'Business tip: sleep is a growth strategy.', by: 'Restful Strategist' },
  'phone-app': { text: 'Weekend plans: sell things while doing absolutely nothing.', by: 'Relaxed Entrepreneur' },
  'brands-tour': { text: 'Fonts are like shoes. Two is stylish. Seven is a crime scene.', by: 'Typography Nerd' },
  'brand-from-website': { text: 'Photoshoot budget: zero. Ad quality: suspiciously high.', by: 'Budget Whisperer' },
  'brands-and-campaigns': { text: "Your logo doesn't need to be bigger. Your offer does.", by: 'Offer Architect' },
  'campaign-per-product': { text: 'Make fifty versions. Let the market pick its favorite child.', by: 'Market Researcher' },
  'ad-copies': { text: 'Benefits sell. Features explain. Puns occasionally do both.', by: 'Pun Lover' },
  'search-and-filters': { text: 'A thumbnail is a first date. Dress accordingly.', by: 'Dating Coach' },
  cockpit: { text: 'Hold please. Your ad is practicing its thumb-stopping face.', by: 'Social Media Star' },
  prompts: { text: 'Clear beats cute. Unless cute is also clear. Then cute wins.', by: 'Marketing Guru' },
  'saved-templates': { text: 'Monday called. It wants fresh ads.', by: 'Workday Warrior' },
  library: { text: "A 'failed' ad is just data with bad manners.", by: 'Polite Analyst' },
  skills: { text: "Hang on, we're convincing the pixels to cooperate.", by: 'Tech Whisperer' },
  enlarge: { text: 'Your product is not boring. Your photo of it might be.', by: 'Brutal Truth' },
  'home-tour': { text: 'Coffee in one hand, confidence in the other.', by: 'Caffeinated Creator' },
  'get-help': { text: 'This loading bar believes in you.', by: 'Optimist Prime' },
  'how-tokens-work': { text: 'Traffic is vanity. Sales are sanity. Profit is a nap.', by: 'Metric Philosopher' },
  'track-brands': { text: "Pause the losers without guilt. They'd do the same to you.", by: 'Ruthless Marketer' },
  'workspaces-tokens-teams': { text: 'Hustle smart. Nap strategically.', by: 'Balanced Hustler' },
  affiliates: { text: 'Every dollar you spend should come back with friends.', by: 'ROI Enthusiast' },
  'full-walkthrough-a': { text: 'Coffee in one hand, confidence in the other.', by: 'Caffeinated Creator' },
  'full-walkthrough-b': { text: 'Weekend plans: sell things while doing absolutely nothing.', by: 'Relaxed Entrepreneur' },
  'full-course': { text: 'Patience, entrepreneur. Even Rome needed a few Renders.', by: 'History Buff' },
}

const FALLBACK: ClosingQuote = { text: 'Keep calm and Render on.', by: 'Zen Marketer' }

export function closingQuote(id: string): ClosingQuote {
  return QUOTES[id] ?? FALLBACK
}
