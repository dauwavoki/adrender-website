import { withBookends, type Story } from './engine/story'
import { SKILLS_CAPTIONS, SKILLS_DESKTOP, SKILLS_PHONE, SKILLS_PHONE_CAPTIONS } from './stories/skills'
import { BRANDTOUR_CAPTIONS, BRANDTOUR_DESKTOP, BRANDTOUR_PHONE, BRANDTOUR_PHONE_CAPTIONS } from './stories/brandtour'
import { TRACKING_CAPTIONS, TRACKING_DESKTOP, TRACKING_PHONE, TRACKING_PHONE_CAPTIONS } from './stories/tracking'
import { TOKENS_CAPTIONS, TOKENS_DESKTOP, TOKENS_PHONE } from './stories/tokens'
import { GETHELP_CAPTIONS, GETHELP_DESKTOP, GETHELP_PHONE } from './stories/gethelp'
import { HOMETOUR_CAPTIONS, HOMETOUR_DESKTOP, HOMETOUR_PHONE, HOMETOUR_PHONE_CAPTIONS } from './stories/hometour'
import { ENLARGE_CAPTIONS, ENLARGE_DESKTOP, ENLARGE_PHONE } from './stories/enlarge'
import { PHONEAPP_CAPTIONS, PHONEAPP_DESKTOP, PHONEAPP_PHONE, PHONEAPP_PHONE_CAPTIONS } from './stories/phoneapp'
import { AFFILIATES_CAPTIONS, AFFILIATES_DESKTOP, AFFILIATES_PHONE, WORKSPACES_CAPTIONS, WORKSPACES_DESKTOP, WORKSPACES_PHONE } from './stories/account'
import { SAVED_CAPTIONS, SAVED_DESKTOP, SAVED_PHONE } from './stories/saved'
import { SEARCH_DESKTOP, SEARCH_PHONE } from './stories/search'
import { PROMPTS_DESKTOP, PROMPTS_PHONE } from './stories/prompts'
import { ADSLIB_CAPTIONS, ADSLIB_DESKTOP, ADSLIB_PHONE } from './stories/adslib'
import { SPOT_CAPTIONS, SPOT_TALL, SPOT_WIDE } from './stories/spot'
import { AD_TALL, AD_WIDE, INTRO_DESKTOP, INTRO_PHONE } from './stories/intro'
import { BRANDSITE_DESKTOP, BRANDSITE_PHONE, COCKPIT_DESKTOP, COCKPIT_PHONE, MORE_CAPTIONS, MUSTDO_DESKTOP, MUSTDO_PHONE } from './stories/more'
import { ADCOPIES_DESKTOP, ADCOPIES_PHONE, BRANDS_DESKTOP, BRANDS_PHONE, KIT_CAPTIONS, ONEPRODUCT_DESKTOP, ONEPRODUCT_PHONE } from './stories/kit'

/**
 * The tutorials collection. The first entry is always the intro.
 * To add a tutorial: build its two stories (wide + phone), add `stories`, and it plays.
 * Entries without `stories` show as "Coming soon". `learn` and `steps` are shown only when written.
 */
export type Tutorial = {
  id: string
  category: string
  title: string
  summary: string
  tags: string[]
  /** Both sizes of the same video: `desktop` is wide, `phone` is tall. Missing = coming soon. */
  stories?: { desktop: Story; phone: Story }
  /** Ad-style video: hook, big captions and end card over the app. */
  ad?: boolean
  /** Creative ad drawn from scratch (SpotScene), not the app. */
  spot?: boolean
  /** Step captions shown over the video. */
  captions?: readonly string[]
  /** Phone view captions, when they differ from the desktop ones. */
  phoneCaptions?: readonly string[]
  learn?: string[]
  steps?: string[]
  /** Opening line under the title (defaults to the summary). */
  opener?: string
  /** Link on the closing card. */
  link?: string
  /** Line on the closing card. */
  closer?: string
  /** Clean info-card look (no darkened background): a = dark card, b = light card. */
  look?: 'a' | 'b'
  /** Only on the admin test page (/tutorials-test) until it moves to /tutorials. */
  test?: boolean
  /** Also gets its own page at /tutorials/<id> (needs `stories` and text: learn, steps or captions). Read by scripts/site-urls.mjs too. */
  page?: boolean
  /**
   * Coded motion ad drawn on its own canvas page in /public/ads (not the app engine).
   * The page takes ?view=desktop|phone and plays in a frame; it also renders to MP4 frame by frame.
   */
  /** phoneOnly: the ad exists only in the tall phone size, so the player always shows it tall. */
  motion?: { src: string; seconds: number; phoneOnly?: boolean }
}

import { FULLWALK_1, FULLWALK_CAPTIONS } from "./stories/fullwalk";
import { FULLWALK_PHONE } from "./stories/fullwalkPhone";
import { CAPTIONS } from "./showcaseData";

const LIST: Tutorial[] = [
  {
    id: 'intro',
    page: true,
    category: 'Getting started',
    title: 'Intro: from your website to finished ads',
    summary: 'Add your brand from its website, pick winning templates, render, and open your ads.',
    tags: ['getting started', 'brand', 'templates', 'render', 'library'],
    stories: { desktop: INTRO_DESKTOP, phone: INTRO_PHONE },
    learn: [
      'Add a brand by scanning its website: logo, colors, voice, audience and products fill in for you.',
      'Pick winning image and video templates and choose the brand to render them for.',
      'Find your finished ads in My Ads Library.',
    ],
    steps: [
      'Open Brands & Campaigns, press Add, type your website and press Scan.',
      'Review the profile AdRender builds: colors, voice, audience and products with ready ad copies.',
      'Open Templates and add two image and two video templates to the cockpit.',
      'Choose your brand, choose a skill such as Clone, and press Render.',
      'Open the Ready tab or My Ads Library to see and download your ads.',
    ],
  },
  {
    id: "full-walkthrough-1",
    category: "Getting started",
    title: "Quick Walkthrough",
    summary: "Browse, the cockpit, Brands & Campaigns, Render, your Library and Home, in one smooth take.",
    tags: ["walkthrough", "overview", "full tour", "getting started"],
    stories: { desktop: FULLWALK_1, phone: FULLWALK_PHONE },
    captions: FULLWALK_CAPTIONS,
    closer: "Pick a template, add your brand, render. Your first ads are free.",
    look: "a",
    learn: [
      "Browse over 100 million community templates, image or video, and add the ones you like to the cockpit.",
      "Add your brand by scanning your site URL or Shopify store URL, then upload docs for even more brand data.",
      "Pick the brand and product, choose a tier, and render dozens of ads from different templates at once.",
    ],
    steps: [
      "Browse templates, then use Save, Track or Use on any template.",
      "Open Brands & Campaigns, paste your site URL and press Scan.",
      "Open the cockpit, choose your brand and product, then choose a tier in Settings.",
      "Press Render and keep working. Ready ads land in My Ads Library.",
    ],
  },
  {
    id: 'linear-walkthrough',
    category: 'Getting started',
    title: 'Linear Walkthrough',
    summary: 'The step by step version: create your brand from its website, find templates, and get your ads.',
    tags: ['walkthrough', 'getting started', 'brand', 'templates', 'render', 'library'],
    stories: { desktop: INTRO_DESKTOP, phone: INTRO_PHONE },
    captions: CAPTIONS,
    learn: [
      'Three steps from start to finished ads: create your brand or campaign, find templates, get your ads.',
      'Your brand is built from its website: logo, colors, voice, audience and products fill in for you.',
      'Finished image and video ads open in My Ads Library, ready to download.',
    ],
    steps: [
      'Create your brand or campaign: type your website on Home and press Scan.',
      'Find templates: add image and video templates to the cockpit.',
      'Get your ads: choose your brand, press Render, then open your ads in My Ads Library.',
    ],
  },
  {
    id: 'bf-3d',
    category: 'Black Friday',
    title: 'Ad: Black Friday, 3D',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. Real app pieces flying through 3D space with one continuous camera.',
    tags: ['ad', 'black friday', 'sale', 'promo', '3d', 'social'],
    motion: { src: '/ads/bf-3d', seconds: 37 },
    ad: true,
    test: true,
    learn: [
      'Style: made with the saas-animation skill. Every shot turns into the next: logo, offer card, wall of ads, template, your version, results, offer, logo.',
      'Built from the AdRender logo and the YourBrand example ads already on the site.',
      'Captions are on. Ready for music.',
    ],
  },
  {
    id: 'bf-dither-lime',
    category: 'Black Friday',
    title: 'Ad: Black Friday, pixel dither (lime)',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. Black and lime pixel dithering with a node-graph dashboard and a bento grid.',
    tags: ['ad', 'black friday', 'sale', 'promo', 'dither', 'pixel', 'social'],
    motion: { src: '/ads/bf-dither-lime', seconds: 36 },
    ad: true,
    test: true,
    learn: [
      'Style: ordered (Bayer) pixel dithering in black and lime, with pixel-dissolve transitions between shots.',
      'Influences: a node-graph AI dashboard, a bento stats grid, and procedural nature growth (a phyllotaxis spiral that forms the 50%).',
      'Captions are on. Ready for music.',
    ],
  },
  {
    id: 'bf-dither-orbit',
    category: 'Black Friday',
    title: 'Ad: Black Friday, pixel dither (orbit)',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. A 3D orbit of ads, a segmented gauge, a flow chart and an AI prompt card over dithered magenta and navy.',
    tags: ['ad', 'black friday', 'sale', 'promo', 'dither', 'pixel', 'orbit', 'social'],
    motion: { src: '/ads/bf-dither-orbit', seconds: 37 },
    ad: true,
    test: true,
    learn: [
      'Style: ordered (Bayer) pixel dithering in navy and magenta with lime accents, opening and closing on warm paper.',
      'Influences: a 3D orbit portfolio hero, a tilted AI platform UI kit (gauge, prompt bar, orb), and full-screen data charts (Sankey).',
      'Captions are on. Ready for music.',
    ],
  },
  {
    id: 'bf-real-app',
    category: 'Black Friday',
    title: 'Ad: Black Friday, the real app',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. The real AdRender screens in 3D, from Browse templates to My Ads Library, with sound.',
    tags: ['ad', 'black friday', 'sale', 'promo', '3d', 'app', 'social'],
    motion: { src: '/ads/bf-real-app', seconds: 30 },
    ad: true,
    test: true,
    learn: [
      'Made from real app screenshots: Home, Browse templates, the prompt bar and My Ads Library. Other brands\' ads are shown as pixel dither.',
      'No fades: screens switch to pixel dither and back cell by cell, the Render button grows into the offer, words slide up into place.',
      'Sound: press the speaker button on the player. The MP4 has the sound built in.',
    ],
  },
  {
    id: 'bf-cinematic',
    category: 'Black Friday',
    title: 'Ad: Black Friday, cinematic',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. The real 3D AdRender logo under one light, a winning ad taken apart and rebuilt as your brand, with sound.',
    tags: ['ad', 'black friday', 'sale', 'promo', '3d', 'logo', 'cinematic', 'social'],
    motion: { src: '/ads/bf-cinematic', seconds: 30 },
    ad: true,
    test: true,
    learn: [
      'The logo is the real 3D shape from the logo pack, lit by one moving key light.',
      'The ad comes apart into cut-out layers (the shoe moves like a puppet) and is rebuilt as YourBrand behind a moving hard edge. No fades anywhere.',
      'Sound: press the speaker button on the player. The MP4 has the sound built in.',
    ],
  },
  {
    id: 'ad-trailer',
    category: 'Getting started',
    title: 'Ad: AdRender trailer',
    summary: 'A short, colourful trailer of the app: find an ad that already works, add your brand, press Render, hundreds of ads, image and video, then Start free.',
    tags: ['ad', 'trailer', 'promo', 'app', 'colour', 'social'],
    motion: { src: '/ads/trailer', seconds: 22.2 },
    ad: true,
    test: true,
    learn: [
      'Six scenes, each on its own bright colour. A solid colour slab slides in before every cut. Nothing fades.',
      'Other brands\' ads in the first scene are pixel dither; the template turns into the YourBrand ad cell by cell after Render.',
      'The video scene plays real YourBrand clips (only parts with no text baked in).',
      'Sound effects only, no music: press the speaker button on the player.',
    ],
  },
  {
    id: 'ad-trailer-refs',
    category: 'Getting started',
    title: 'Ad: AdRender trailer, her photo in every ad',
    summary: 'Second trailer style: her photo and a template go into the cockpit (desktop screenshot, phone app sheet on phone), Render, then she appears in your brand\'s version of that template (Clone) and at a luau from one line (Playground).',
    tags: ['ad', 'trailer', 'reference', 'clone', 'playground', 'promo', 'social'],
    motion: { src: '/ads/trailer-refs', seconds: 23 },
    ad: true,
    test: true,
    learn: [
      'Every picture is a real AdRender render: two Clone results with a reference photo, and one Playground result from "She\'s at a luau." with no template.',
      'The template shows clearly with a Template tag over its logo; each result is uncovered over the template so the link is easy to see.',
      'Sound effects only, no music: press the speaker button on the player.',
    ],
  },
  {
    id: 'ad-orbit',
    category: 'Getting started',
    title: 'Ad: Rendered from space (desktop + phone)',
    summary: 'UGC style: a creator films her laptop in a spaceship. She picks nine proven templates, switches to Clone, hits Render, and nine on-brand ads land. Then bags, shoes, perfume, and hundreds more.',
    tags: ['ad', 'ugc', 'space', 'laptop', 'clone', 'voice', 'phone', 'desktop', 'social'],
    motion: { src: '/ads/orbit', seconds: 39.4 },
    ad: true,
    test: true,
    learn: [
      'One voice, music and effects. Turn the sound on with the speaker button.',
      'Two cuts of the same ad: the wide one, and a phone one with closer, shakier zooms.',
      'The laptop, the cabin and the planet are live 3D. Every template and finished ad is a real pair from the ad packs.',
    ],
  },
  {
    id: 'ad-hold',
    category: 'Getting started',
    title: 'Ad: Please hold for your ad (phone) 5.6',
    summary: 'Fun ad, phone only: you are number 93 in line for a new ad, and the wait is six weeks. Then the cheerful phone robot says press 1 for a winning ad, 2 for your logo, 3 for your product, and it is ready in seconds.',
    tags: ['ad', 'fun', 'phone call', 'on hold', 'voice', 'phone', 'social'],
    motion: { src: '/ads/hold', seconds: 43, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'One voice, hold music and key tones. Turn the sound on.',
      'Every key you hear lights up on the phone.',
      'The old ad, the new ad and the hundreds are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-luggage',
    category: 'Getting started',
    title: 'Ad: Lost luggage (phone) 5.6',
    summary: 'Fun ad, phone only: tired old ads go round an airport baggage belt while your new ad is delayed, revision 14. Then a winning ad comes down the chute, gets your logo and your shoe, and soon there is a whole cart of them.',
    tags: ['ad', 'fun', 'airport', 'luggage', 'voice', 'phone', 'social'],
    motion: { src: '/ads/luggage', seconds: 43.2, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'One bored airport announcer, music and airport sounds. Turn the sound on.',
      'The airport, the belt and the suitcases are 3D renders.',
      'The ads printed on the suitcases are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-retirement',
    category: 'Getting started',
    title: 'Ad: The retirement party (phone) 5.6',
    summary: 'Fun ad, phone only: the boss gives a speech for an old ad in a party hat. It took 11 people and 9 weeks, and everyone scrolled past it. Then the door opens and the new hires walk in, hundreds of them.',
    tags: ['ad', 'fun', 'office party', 'ad fatigue', 'voice', 'phone', 'social'],
    motion: { src: '/ads/retirement', seconds: 43.8, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'One warm boss, party music and a small crowd. Turn the sound on.',
      'The party room, the cake and the hats are 3D renders.',
      'The retiring ad and all the new hires are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-noir',
    category: 'Getting started',
    title: 'Ad: Who killed the click? (phone) 5.6',
    summary: 'Fun ad, phone only: a film noir. A detective hunts whoever killed the click. All five suspects are the same old ad. Then she walks in, and the colour with her.',
    tags: ['ad', 'fun', 'film noir', 'detective', 'voice', 'phone', 'social'],
    motion: { src: '/ads/noir', seconds: 51.2, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Three voices, rain and slow jazz. Turn the sound on.',
      'Black and white until the winning ad arrives in colour.',
      'The suspects and the lit windows are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-shopping',
    category: 'Getting started',
    title: 'Ad: There has got to be a better way (phone) 5.6',
    summary: 'Fun ad, phone only: a late-night shopping channel. Making one ad by hand ends in tape and paper balls, so the host puts a winning ad, a logo and a shoe in a blender.',
    tags: ['ad', 'fun', 'shopping channel', 'infomercial', 'voice', 'phone', 'social'],
    motion: { src: '/ads/shopping', seconds: 45, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Two voices and a cheesy organ jingle. Turn the sound on.',
      'Grey while she makes the ad by hand, full colour after.',
      'Everything that comes out of the blender is a real YourBrand ad.',
    ],
  },
  {
    id: 'ad-thumb',
    category: 'Getting started',
    title: 'Ad: The thumb\'s cup final (phone) 5.6',
    summary: 'Fun ad, phone only: two commentators call a thumb scrolling a feed like a cup final. 200 ads, not one stop. Then he stops.',
    tags: ['ad', 'fun', 'sports', 'commentary', 'voice', 'phone', 'social'],
    motion: { src: '/ads/thumb', seconds: 47.2, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Two commentators, a crowd and a drum. Turn the sound on.',
      'The replay shows how the ad was made: a winning ad, a logo, a product.',
      'The bench and the whole stand are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-ballad',
    category: 'Getting started',
    title: 'Ad: It\'s not you, it\'s your ad (phone) 5.6',
    summary: 'Fun ad, phone only: an 80s power ballad sung to an ad that is not working. Three likes, and two were his mom. Then he takes a winner and makes it his.',
    tags: ['ad', 'fun', 'song', 'power ballad', '80s', 'phone', 'social'],
    motion: { src: '/ads/ballad', seconds: 39.6, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'A whole song, written for AdRender. Turn the sound on.',
      'Every word lights up in neon as it is sung.',
      'The old ad and the hundreds are real YourBrand ads.',
    ],
  },
  {
    id: 'ad-founder',
    category: 'Getting started',
    title: 'Ad: The founder, a nature film (phone) 5.6',
    summary: 'Fun ad, phone only: a small business owner filmed like a rare animal at 2 a.m. She moves the logo left, and back to the right. Then a winning ad walks in, the herd follows, and she finally sleeps.',
    tags: ['ad', 'fun', 'nature documentary', 'founder', 'phone', 'social'],
    motion: { src: '/ads/founder', seconds: 45.2, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Nine realistic photos made for this ad. Nobody in them is a real person.',
      'The herd is made of real YourBrand ads, with horns and four legs.',
      'One narrator, crickets, hooves and birds. An orchestra comes next.',
    ],
  },
  {
    id: 'ad-tired',
    category: 'Getting started',
    title: 'Ad: Give your old ad a rest (phone) 5.6',
    summary: 'Fun ad, phone only: an ad that has run since March lies on a therapist\'s couch. The prescription is one winning ad, your brand and a few seconds. Repeat as needed, and the old ad retires to the beach.',
    tags: ['ad', 'fun', 'ad fatigue', 'therapist', 'phone', 'social'],
    motion: { src: '/ads/tired', seconds: 47.3, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'About ad fatigue: the same woman has seen the same ad 47 times, and she scrolls.',
      'The old ad is a real YourBrand ad, faded and creased, with a drawn face, arms and legs.',
      'Two voices: the tired ad and its therapist. Sound effects; music comes next.',
    ],
  },
  {
    id: 'ad-match',
    category: 'Getting started',
    title: 'Ad: It\'s a match (phone) 5.5',
    summary: 'Fun ad, phone only: swipe through ad templates like a dating app, match with one that already works, press Render on the first date, then hundreds of ads.',
    tags: ['ad', 'fun', 'swipe', 'match', 'phone', 'social'],
    motion: { src: '/ads/match', seconds: 17.4, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Two bad templates get a Nope, the running shoe template gets a Winner stamp, then "It\'s a match." with YourBrand.',
      'Other brands\' ads stay pixel dither; the template turns into the YourBrand ad cell by cell after Render.',
      'Sound effects only, no music: press the speaker button on the player.',
    ],
  },
  {
    id: 'ad-match-v2',
    category: 'Getting started',
    title: 'Ad: It\'s a match (phone) 5.6',
    summary: 'Fun ad, phone only: your brand is single, goes on some bad dates (Blurry, Wall of Text, SALE), then matches with a winning ad. Seconds later, it is an ad, and soon there are hundreds.',
    tags: ['ad', 'fun', 'swipe', 'match', 'phone', 'social'],
    motion: { src: '/ads/match-v2', seconds: 36.7, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'The bad dates are drawn ads with their own dating profiles; the winning ad is the real shoe template with a tag over its logo.',
      'The two chat, press Render, and the newborn ad has your shoes and its layout. Then the family: hundreds of ads.',
      'Voiced by your brand\'s best friend, who has opinions about every date. Sound effects, no music.',
    ],
  },
  {
    id: 'ad-recipe',
    category: 'Getting started',
    title: 'Ad: Today\'s recipe, a fresh ad 5.5',
    summary: 'Fun ad, cooking show: a template that already works, your logo, product photo and colours go into the pot, press Render, ding, your ad comes out. Serves hundreds.',
    tags: ['ad', 'fun', 'cooking', 'recipe', 'promo', 'social'],
    motion: { src: '/ads/recipe', seconds: 19.8 },
    ad: true,
    test: true,
    learn: [
      'Each ingredient ticks off the list as it lands in the pot; the lid rattles while it cooks.',
      'The finished YourBrand ad rises out of the pot, then ads ride past on conveyor belts.',
      'Sound effects only, no music: press the speaker button on the player.',
    ],
  },
  {
    id: 'ad-recipe-v2',
    category: 'Getting started',
    title: 'Ad: Today\'s recipe, a fresh ad 5.6',
    summary: 'Fun ad, phone only, cooking show: slice 1 ad that already works, add your brand to taste, drop in 1 fresh product, mix, press Render, and out comes a cake made of ads.',
    tags: ['ad', 'fun', 'cooking', 'recipe', 'phone', 'social'],
    motion: { src: '/ads/recipe-v2', seconds: 34.6, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'A drawn chef opens and closes the show; every step is a recipe line at the top of the screen.',
      'The whisked brand colours turn into the oven window, and the dough bakes into YourBrand ads square by square.',
      'Voiced by a TV chef who takes ads very seriously. Sound effects, no music.',
    ],
  },
  {
    id: 'ad-forecast',
    category: 'Getting started',
    title: 'Ad: Your ad forecast 5.5',
    summary: 'Fun ad, TV weather report: Monday a cloud of winning ads moves in, Tuesday press Render and a YourBrand front sweeps the map, Wednesday heavy ad showers, then ads all week.',
    tags: ['ad', 'fun', 'weather', 'forecast', 'promo', 'social'],
    motion: { src: '/ads/forecast', seconds: 18.8 },
    ad: true,
    test: true,
    learn: [
      'The weather front turns the map and every card in the cloud into YourBrand colours as it passes.',
      'Other brands\' ads stay pixel dither until the front reaches them.',
      'Sound effects only, no music: press the speaker button on the player.',
    ],
  },
  {
    id: 'ad-forecast-v2',
    category: 'Getting started',
    title: 'Ad: Your ad forecast 5.6',
    summary: 'Fun ad, phone only, TV weather report: a shop on day 43 of an ad drought, a hurricane of winning ads meets your brand, a week of ads ahead, then a downpour and a live report from the storm.',
    tags: ['ad', 'fun', 'weather', 'forecast', 'phone', 'social'],
    motion: { src: '/ads/forecast-v2', seconds: 36.4, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'The shop is the hero: windows for eyes, a door for a mouth, a red carpet for a tongue.',
      'The hurricane is full of real ad photos in other colors until it meets your brand, then every card turns into yours.',
      'Voiced by a news anchor who stays calm until the storm arrives. Sound effects, no music.',
    ],
  },
  {
    id: 'ad-ugc-reaction',
    category: 'Getting started',
    title: 'Ad: UGC reaction (phone)',
    summary: 'UGC style, phone only: a creator reacts to AdRender and shows the best parts. A drawn anime girl stands in for the creator until the real footage is added.',
    tags: ['ad', 'ugc', 'reaction', 'creator', 'phone', 'social', 'voice'],
    motion: { src: '/ads/ugc-reaction', seconds: 40.4, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Voice: ElevenLabs "Elodie – Bubbly & Upbeat Social Media". Captions pop a few words at a time.',
      'The anime girl is a stand-in for the real creator footage.',
      'Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-ugc-asian',
    category: 'Getting started',
    title: 'Ad: UGC reaction, Asian creator (phone)',
    summary: 'UGC style, phone only: a drawn East Asian anime girl stands in for the creator, reacts to AdRender and shows the best parts.',
    tags: ['ad', 'ugc', 'reaction', 'creator', 'phone', 'social', 'voice'],
    motion: { src: '/ads/ugc-asian', seconds: 37.4, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Voice: ElevenLabs "Isabelle Zhang". Captions pop a few words at a time.',
      'The drawn girl is a stand-in for the real creator footage.',
      'Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-ugc-vice',
    category: 'Getting started',
    title: 'Ad: UGC reaction, Vice heist (phone)',
    summary: 'UGC style, phone only: a cool guy in shades on a sunset balcony pulls "the cleanest job in advertising". Sunset synthwave colours, heist theme.',
    tags: ['ad', 'ugc', 'reaction', 'creator', 'phone', 'social', 'voice', 'heist'],
    motion: { src: '/ads/ugc-vice', seconds: 37, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Voice: ElevenLabs "Joe – Cool Presenter". Captions pop a few words at a time.',
      'A game-trailer feel only: no game characters, logos or fonts are used.',
      'Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-ugc-drive',
    category: 'Getting started',
    title: 'Ad: UGC reaction, driving intro (phone)',
    summary: 'UGC style, phone only: a sunset driving intro with game-trailer lettering ("THE AD JOB"), then the heist reaction.',
    tags: ['ad', 'ugc', 'reaction', 'creator', 'phone', 'social', 'voice', 'heist', 'driving'],
    motion: { src: '/ads/ugc-drive', seconds: 43.2, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Same voice as the Vice heist ad, after a 6 second driving intro.',
      'Lettering uses free fonts (Titan One, Mr Dafoe). No game logos, fonts or characters.',
      'Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-ugc-redhair',
    category: 'Getting started',
    title: 'Ad: UGC reaction, red-hair creator (phone)',
    summary: 'UGC style, phone only: a drawn red-hair girl screams at her laptop, then a quick tour of AdRender as her reaction.',
    tags: ['ad', 'ugc', 'reaction', 'creator', 'phone', 'social', 'voice'],
    motion: { src: '/ads/ugc-redhair', seconds: 27.41, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Opens on a drawn girl copying a real 6 second reaction clip beat by beat, then pick a template, add your product and logo, Render, boom.',
      'Voice: ElevenLabs "Liz". Her reaction comes back on "I\'m actually shook".',
      'Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-story-mia',
    category: 'Getting started',
    title: 'Ad: Story, Mia (phone)',
    summary: 'Cover-art collage, then Mia, who sells streetwear: her photo and her vest become her ads.',
    tags: ['ad', 'story', 'cover', 'phone', 'social'],
    motion: { src: '/ads/story-mia', seconds: 23.6, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Opens on a cover-art collage of drawn panels, then zooms into Mia.',
      'Our own art and wording. No game logos, characters or fonts.',
      'Sound effects only. Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-story-leo',
    category: 'Getting started',
    title: 'Ad: Story, Leo (phone)',
    summary: 'Cover-art collage, then Leo, who drops sneakers: one template becomes his ad, then hundreds.',
    tags: ['ad', 'story', 'cover', 'phone', 'social'],
    motion: { src: '/ads/story-leo', seconds: 23.6, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Opens on a cover-art collage of drawn panels, then zooms into Leo.',
      'Our own art and wording. No game logos, characters or fonts.',
      'Sound effects only. Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-story-kai',
    category: 'Getting started',
    title: 'Ad: Story, Kai (phone)',
    summary: 'Cover-art collage, then Kai, who rents boats: image ads and video ads, booked all summer.',
    tags: ['ad', 'story', 'cover', 'phone', 'social'],
    motion: { src: '/ads/story-kai', seconds: 23.6, phoneOnly: true },
    ad: true,
    test: true,
    learn: [
      'Opens on a cover-art collage of drawn panels, then zooms into Kai and her boat.',
      'Our own art and wording. No game logos, characters or fonts.',
      'Sound effects only. Press the speaker button on the player for sound.',
    ],
  },
  {
    id: 'ad-sell',
    category: 'Getting started',
    title: 'Ad: Got something to sell?',
    summary: 'A short ad hosted by a halftone 3D character: your products, hundreds of ads in minutes, everything handled, and the numbers from the site.',
    tags: ['ad', 'promo', 'avatar', 'halftone', 'social'],
    motion: { src: '/ads/sell', seconds: 19.2 },
    ad: true,
    test: true,
    learn: [
      'Six quick scenes with hard cuts. Words slide up, accents are written in, cards pop. Nothing fades.',
      'The host is a 3D character drawn as halftone dots, so she blinks, winks, talks and turns her head.',
      'Numbers come from the site: 100M+ ads benchmarked, 11 formats, $19 to start, hundreds of ads in under 10 minutes.',
      'Voiceover: press the speaker button on the player. Her mouth follows the voice.',
    ],
  },
  {
    id: 'ad-partners-pitch',
    category: 'Getting started',
    title: 'Ad: AdRender for agencies',
    summary: 'The partners pitch for agencies and marketing teams: every client needs new ads every week, hand-made ads don’t scale, AdRender rebuilds winning ads for each client, and three ways to work with us.',
    tags: ['ad', 'agencies', 'partners', 'social'],
    motion: { src: '/ads/partners-pitch', seconds: 40.7 },
    ad: true,
    learn: [
      'Hard colour slabs between scenes. Words slide up solid, cards pop. Nothing fades.',
      'Voice-over with small captions. Press the speaker button on the player.',
      'Ends on adrender.app/partners.',
    ],
  },
  {
    id: 'ad-affiliate-pitch',
    category: 'Getting started',
    title: 'Ad: AdRender affiliate program',
    summary: 'The affiliate pitch: why brands need new ads every week, what designers and agencies charge, how AdRender rebuilds winning ads for about 10 cents each, and how split share lets affiliates set their own deal.',
    tags: ['ad', 'affiliates', 'split share', 'commission', 'social'],
    motion: { src: '/ads/affiliate-pitch', seconds: 49.5 },
    ad: true,
    learn: [
      'Hard colour slabs between scenes. Words slide up solid, cards pop. Nothing fades.',
      'Voice-over with small captions. Press the speaker button on the player; the MP4 has the sound built in.',
      'The split share slider follows the voice: bigger discount, then more commission.',
    ],
  },
  {
    id: 'bf-pipeline',
    category: 'Black Friday',
    title: 'Ad: Black Friday, pipeline',
    summary: 'Black Friday sale ad: 50% off your first month on every plan, one week only. A winning ad is scanned and taken apart in place, rebuilt with your brand through the Clone skill, and every empty card fills with a new ad.',
    tags: ['ad', 'black friday', 'sale', 'promo', 'pipeline', 'dither', 'clone', 'social'],
    motion: { src: '/ads/bf-pipeline', seconds: 34 },
    ad: true,
    learn: [
      'One continuous scene. Cards only slide, pop or switch pixel by pixel. Nothing fades.',
      'The winning ads on top are the real image and video templates, and the videos play.',
      'Each empty card decodes through its own mix of brand colours before it turns into the finished ad.',
      'Voiceover: press the speaker button on the player. The MP4 has it built in.',
    ],
  },
  {
    id: 'ad-remix',
    category: 'Getting started',
    title: 'Ad: remix winning ads into your brand',
    summary: 'A short ad-style cut of the intro, with a hook, big captions and a closing call to action. Made for social.',
    tags: ['ad', 'promo', 'social', 'tiktok', 'instagram'],
    stories: { desktop: AD_WIDE, phone: AD_TALL },
    ad: true,
  },
  {
    id: 'spot-one-second',
    category: 'Getting started',
    title: 'Ad: you get one second',
    summary: 'A 38-second creative ad about why winning ads matter and how AdRender remixes them into your brand. Captions on, ready for music.',
    tags: ['ad', 'promo', 'creative', 'social', 'tiktok', 'instagram', 'youtube'],
    stories: { desktop: SPOT_WIDE, phone: SPOT_TALL },
    spot: true,
    ad: true,
    captions: SPOT_CAPTIONS,
  },
  {
    id: "must-do-setup",
    page: true,
    category: "Getting started",
    title: "Best practices: setting up AdRender for great ads",
    summary: "Our recommended first steps for the best results. Not the only way to use AdRender, just a quick setup that makes every ad come out on brand.",
    tags: ["setup", "first", "steps", "best practices", "recommended"],
    stories: { desktop: MUSTDO_DESKTOP, phone: MUSTDO_PHONE },
    captions: MORE_CAPTIONS,
    learn: ['Four quick, recommended steps help every ad come out on brand.','Your website fills in the brand for you. You only check it.','Audience and negative words are set once and used every time.'],
    steps: ['Add your website to a new brand and press Scan.','Pick your audience.','Add words AdRender must never use.','Pick the brand in the cockpit before you render.'],
  },
  {
    id: "phone-app",
    page: true,
    category: "Getting started",
    title: "The phone app: add it to your Home Screen",
    summary: "Open AdRender in Chrome on your phone, add it to your Home Screen, then open it as an app with no address bar.",
    tags: ["phone", "app", "install", "home screen", "iphone", "android", "mobile", "chrome"],
    stories: { desktop: PHONEAPP_DESKTOP, phone: PHONEAPP_PHONE },
    captions: PHONEAPP_CAPTIONS,
    phoneCaptions: PHONEAPP_PHONE_CAPTIONS,
    learn: ['You can add AdRender to your phone\'s Home Screen.', 'It then opens full screen, like an app, with no address bar.', 'On a computer, scan the code to open it on your phone.'],
    steps: ['On a computer, open Home and press Get the phone app, then scan the code. Or open app.adrender.app in Chrome on your phone.', 'Android: tap the ⋮ menu at the top right, scroll down and tap Install and create shortcut, then Install.', 'iPhone: open it in Safari, tap Share, then Add to Home Screen, then Add.', 'Open AdRender from your Home Screen.'],
  },
  {
    id: "playground",
    category: "Getting started",
    title: "Exploring the Playground",
    summary: "Try ideas freely in the Playground.",
    tags: ["playground", "explore"],
  },
  {
    id: "brands-tour",
    page: true,
    category: "Brands and campaigns",
    title: "Brands and campaigns: the full tour",
    summary: "Every part of a brand or campaign page: scan your website or connect Shopify, edit the details, pick your audience, load ad copy from a document, manage products and add assets.",
    tags: ["brands", "campaigns", "scan", "shopify", "documents", "ad copy", "products", "assets", "negative words", "keywords", "audience"],
    stories: { desktop: BRANDTOUR_DESKTOP, phone: BRANDTOUR_PHONE },
    captions: BRANDTOUR_CAPTIONS,
    phoneCaptions: BRANDTOUR_PHONE_CAPTIONS,
  },
  {
    id: "brand-from-website",
    page: true,
    category: "Brands and campaigns",
    title: "Create a brand from your website, fast",
    summary: "Scan a website and get a full brand profile in seconds.",
    tags: ["brand", "website", "scan", "setup"],
    stories: { desktop: BRANDSITE_DESKTOP, phone: BRANDSITE_PHONE },
    captions: MORE_CAPTIONS,
    learn: ['One website address gives you a full brand profile.','Products are found too, with ad copy written for each.','Nothing is saved until you review it.'],
    steps: ['Open Brands & Campaigns and add a brand.','Type your website and press Scan.','Check the name, logo, voice and colors.','Edit anything you want to change. Changes save automatically.'],
  },
  {
    id: "brands-and-campaigns",
    page: true,
    category: "Brands and campaigns",
    title: "Brands and campaigns: how it works",
    summary: "Filter and search your list, then set voice, audience, colors, keywords and negative words on one page.",
    tags: ["brands", "campaigns", "targets", "negative", "words", "target", "marketing", "audience", "voice", "keywords", "colors"],
    stories: { desktop: BRANDS_DESKTOP, phone: BRANDS_PHONE },
    captions: KIT_CAPTIONS,
    learn: [
      'A brand is your whole business. A campaign is one product, offer or season.',
      'Voice, target audience, colors and keywords guide every ad you render.',
      'Negative words keep language you never use out of your ad copy, and the safety check flags any slip.',
    ],
    steps: [
      'Open Brands & Campaigns. Use All, Brands or Campaigns and the search box to find one.',
      'Open a brand and choose Brand info or Campaign info.',
      'Check the voice, pick your target audience and review the colors.',
      'Add keywords to find matching templates faster.',
      'Add negative words, then open Ad copy to see any flagged line.',
    ],
  },

  {
    id: "campaign-per-product",
    page: true,
    category: "Brands and campaigns",
    title: "One product per campaign",
    summary: "Give each product its own campaign, with its own ad copy, so you can see which product wins.",
    tags: ["campaigns", "products", "testing", "sets", "import", "one product"],
    stories: { desktop: ONEPRODUCT_DESKTOP, phone: ONEPRODUCT_PHONE },
    captions: KIT_CAPTIONS,
    learn: [
      'A campaign built around one product keeps its voice and ad copy focused on that product.',
      'Import a product from its page link: pick the images and the name comes with it.',
      'Make one campaign per product, render from each, and compare which product wins.',
    ],
    steps: [
      'Open Brands & Campaigns and press Add brand or campaign.',
      'Choose Campaign info and name the campaign after the product.',
      'Under Products, press Import from URL, paste the product page link and press Fetch images.',
      'Pick the images and press Import.',
      'Open Ad copy to read what was written for that one product. Repeat for each product.',
    ],
  },

  {
    id: "ad-copies",
    page: true,
    category: "Brands and campaigns",
    title: "Automated ad copies",
    summary: "Scan your website or connect Shopify and AdRender writes ad copy for every product. Upload a document for even more.",
    tags: ["ad", "copy", "docs", "voice", "shopify", "website", "scan", "documents", "hooks", "headlines"],
    stories: { desktop: ADCOPIES_DESKTOP, phone: ADCOPIES_PHONE },
    captions: KIT_CAPTIONS,
    learn: [
      'Scan your website or connect your Shopify store and every product gets ad copy written for it.',
      'Each line is a hook, headline, CTA or subject line with a performance score and a safety check.',
      'Upload a brand guide or product sheet and AdRender adds lines from it, keeping the ones you already have.',
    ],
    steps: [
      'Open Brands & Campaigns, add a brand or open one, and find Brand or campaign setup.',
      'Type your website and press Scan, or type your store address and press Connect Shopify Store.',
      'Open Ad copy on any product to read the hooks, headlines, CTAs and subject lines.',
      'Drop a PDF, DOCX or TXT into Documents and press Scan documents.',
      'Pick the brand in the cockpit. The copy is used for you, with no prompt to write.',
    ],
  },

  {
    id: "search-and-filters",
    category: "Templates and creating ads",
    title: "Find winning templates: search and filters",
    summary: "Sort, search with filter and add words, reuse recent searches, filter by niche and run time, and open a brand's ads.",
    tags: ["search", "filters", "templates", "niche", "run time", "brands", "sort"],
    stories: { desktop: SEARCH_DESKTOP, phone: SEARCH_PHONE },
    captions: [],
  },
  {
    id: "cockpit",
    page: true,
    category: "Templates and creating ads",
    title: "The cockpit: templates, brand, skill, render",
    summary: "Add templates, pick a brand and product, use a skill, improve your prompt, set sizes and variations, render, and see when ads are ready.",
    tags: ["cockpit", "render", "templates", "brand", "product", "skill", "settings", "variations", "prompt"],
    stories: { desktop: COCKPIT_DESKTOP, phone: COCKPIT_PHONE },
    captions: MORE_CAPTIONS,
    learn: ['The cockpit is the bar at the bottom of every page.','Picking a brand adds its colors, logo, ad copy and audience for you. The product you pick yourself.','While ads render, the My Ads Library tab, the folded bar and the icons at the top right all show it.'],
    steps: ['Open the cockpit and choose image or video.','Press Use on the templates you like, or press + to upload, add references or use your brand assets.','Pick your brand, then your product.','Add a note if you want, and press Improve prompt to expand it.','Choose sizes and variations in Settings, then press Render.'],
  },
  {
    id: "refine-one-ad",
    category: "Templates and creating ads",
    title: "Keep refining one ad until it is perfect",
    summary: "Use the Ad button to rework the same ad, and save your ads as templates.",
    tags: ["ad", "button", "refine", "reuse", "templates"],
  },
  {
    id: "characters",
    category: "Templates and creating ads",
    title: "Campaigns with your own characters",
    summary: "Image and video campaigns that keep your characters, including UGC.",
    tags: ["characters", "ugc", "video", "image", "campaigns"],
  },
  {
    id: "prompts",
    category: "Templates and creating ads",
    title: "When to use prompts (and when not to)",
    summary: "Most ads need no prompt. Here is when a short note helps, how Improve prompt and Reset work, and where your past prompts live.",
    tags: ["prompts", "prompting", "improve prompt", "notes", "history"],
    stories: { desktop: PROMPTS_DESKTOP, phone: PROMPTS_PHONE },
    captions: [],
  },
  {
    id: "saved-templates",
    category: "Templates and creating ads",
    title: "Saved Templates",
    summary: "Collections, search, sizes, labels, stars, the details panel and the selection bar, then send templates to the cockpit.",
    tags: ["saved templates", "collections", "search", "labels", "star", "download", "move", "use"],
    stories: { desktop: SAVED_DESKTOP, phone: SAVED_PHONE },
    captions: SAVED_CAPTIONS,
  },
  {
    id: "library",
    category: "Templates and creating ads",
    title: "My Ads Library and folders",
    summary: "Approve new ads, check failed renders, group ads into collections, see how each ad was made, and reuse it.",
    tags: ["library", "folders", "collections", "saved templates", "download"],
    stories: { desktop: ADSLIB_DESKTOP, phone: ADSLIB_PHONE },
    captions: ADSLIB_CAPTIONS,
  },
  {
    id: "skills",
    page: true,
    category: "Skills",
    title: "How to use skills",
    summary: "What each skill does, how to switch between them, and how to add your own templates, references and brand assets with the + picker.",
    tags: ["skills", "overview", "clone", "playground", "upscale", "upload", "references", "assets", "picker"],
    stories: { desktop: SKILLS_DESKTOP, phone: SKILLS_PHONE },
    captions: SKILLS_CAPTIONS,
    phoneCaptions: SKILLS_PHONE_CAPTIONS,
  },
  {
    id: "enlarge",
    page: true,
    category: "Skills",
    title: "Enlarge your ads: sharper and bigger",
    summary: "Make a finished ad bigger and sharper with the Upscale icon. Pick 2K or 4K, press Render, and keep your original.",
    tags: ["enlarge", "upscale", "resolution", "2k", "4k", "sharper", "bigger"],
    stories: { desktop: ENLARGE_DESKTOP, phone: ENLARGE_PHONE },
    captions: ENLARGE_CAPTIONS,
  },
  {
    id: "home-tour",
    page: true,
    category: "Getting started",
    title: "Your home page: a quick tour",
    summary: "Walk through your home page from the top: workspace, shortcuts, numbers, tokens, recent templates, inspiration and your plan.",
    tags: ["home", "dashboard", "tour", "overview", "getting started"],
    stories: { desktop: HOMETOUR_DESKTOP, phone: HOMETOUR_PHONE },
    captions: HOMETOUR_CAPTIONS,
    phoneCaptions: HOMETOUR_PHONE_CAPTIONS,
  },
  {
    id: "get-help",
    page: true,
    category: "Getting started",
    title: "Get help inside AdRender",
    summary: "Ask the support chat a question, open a ticket with Get help, or suggest a feature. Works the same on your computer and your phone.",
    tags: ["help", "support", "chat", "ticket", "suggest a feature", "contact"],
    stories: { desktop: GETHELP_DESKTOP, phone: GETHELP_PHONE },
    captions: GETHELP_CAPTIONS,
  },
  {
    id: "how-tokens-work",
    page: true,
    category: "Account",
    title: "How tokens work",
    summary: "Where to see your tokens, what a render costs, how to top up, what happens when a render fails, and how workspaces share one pool.",
    tags: ["tokens", "balance", "top up", "price", "refund", "workspace", "cap", "plan"],
    stories: { desktop: TOKENS_DESKTOP, phone: TOKENS_PHONE },
    captions: TOKENS_CAPTIONS,
  },
  {
    id: "track-brands",
    page: true,
    category: "Templates and creating ads",
    title: "Track brands: new ad templates come to you",
    summary: "Open a brand from any template, press Track, and new ad templates from that brand land in their own collection in Saved Templates.",
    tags: ["track", "tracking", "brands", "competitors", "saved templates", "collections", "new ads"],
    stories: { desktop: TRACKING_DESKTOP, phone: TRACKING_PHONE },
    captions: TRACKING_CAPTIONS,
    phoneCaptions: TRACKING_PHONE_CAPTIONS,
  },
  {
    id: "carousel-gallery",
    category: "Skills",
    title: "Carousel Gallery skill",
    summary: "Make carousel and gallery ads with the Carousel Gallery skill.",
    tags: ["carousel", "gallery", "skill"],
  },
  {
    id: "workspaces-tokens-teams",
    page: true,
    category: "Account",
    title: "Workspaces, tokens and Teams",
    summary: "Create a workspace, top up tokens, invite your team and set a token cap.",
    tags: ["workspaces", "tokens", "teams", "invite", "top up"],
    stories: { desktop: WORKSPACES_DESKTOP, phone: WORKSPACES_PHONE },
    captions: WORKSPACES_CAPTIONS,
  },
  {
    id: "affiliates",
    page: true,
    category: "Make money with AdRender",
    title: "Affiliates: make money with AdRender",
    summary: "Apply to the affiliate program, connect payouts, then share your code and track what you earn.",
    tags: ["affiliate", "commission", "earn", "money"],
    stories: { desktop: AFFILIATES_DESKTOP, phone: AFFILIATES_PHONE },
    captions: AFFILIATES_CAPTIONS,
    link: "adrender.app/affiliates",
    closer: "Read the details and apply on the affiliates page.",
  },
  {
    id: "start-an-agency",
    category: "Make money with AdRender",
    title: "Start an ad agency for free",
    summary: "Build an agency portfolio in minutes and take on clients.",
    tags: ["ad", "agency", "portfolio", "start", "free"],
  },
  {
    id: "marketing-agencies",
    category: "Make money with AdRender",
    title: "Marketing agencies: use AdRender alongside your agency",
    summary: "Add AdRender to the way your agency already works.",
    tags: ["marketing", "agency", "alongside"],
  },
  {
    id: "freelancers",
    category: "Make money with AdRender",
    title: "Freelancers: take on more clients",
    summary: "Deliver more ads to more clients with AdRender.",
    tags: ["freelancers", "clients"],
  },
  {
    id: "ugc-creators",
    category: "Make money with AdRender",
    title: "UGC creators: scale brand deals",
    summary: "Scale brand deals with on-brand UGC.",
    tags: ["ugc", "creators", "brand", "deals"],
  },
  {
    id: "affiliate-marketers",
    category: "For your business",
    title: "Affiliate marketers: fast ad testing",
    summary: "Test many ads fast.",
    tags: ["affiliate", "marketers", "testing"],
  },
  {
    id: "media-buyers",
    category: "For your business",
    title: "Media buyers: why creative volume beats targeting",
    summary: "More creatives beat tighter targeting.",
    tags: ["media", "buyers", "creative", "volume", "targeting"],
  },
  {
    id: "app-game-marketers",
    category: "For your business",
    title: "App and game marketers",
    summary: "Ads for apps and games.",
    tags: ["app", "game", "marketers"],
  },
  {
    id: "beauty-skincare",
    category: "For your business",
    title: "Beauty and skincare brands",
    summary: "Ads for beauty and skincare.",
    tags: ["beauty", "skincare"],
  },
  {
    id: "course-creators",
    category: "For your business",
    title: "Course creators: launch ads",
    summary: "Launch ads for your course.",
    tags: ["course", "creators", "launch"],
  },
  {
    id: "funnel-ads",
    category: "For your business",
    title: "Funnel ads: storytelling",
    summary: "Tell a story from cold to warm to hot audiences.",
    tags: ["funnel", "ads", "storytelling"],
  },
  {
    id: "tips-and-tricks",
    category: "Compilations",
    title: "Tips and Tricks",
    summary: "Short clips of the best tricks.",
    tags: ["tips", "tricks"],
  },
  {
    id: "mistakes",
    category: "Compilations",
    title: "Mistakes you are making in AdRender",
    summary: "Common mistakes and how to avoid them.",
    tags: ["mistakes"],
  },
  {
    id: "full-course",
    category: "Compilations",
    title: "The full AdRender course",
    summary: "Every tutorial in order.",
    tags: ["course", "full"],
  },
]

/** Every walkthrough opens with what it covers and closes with thanks, the logo and a link. Ads have their own. */
export const TUTORIALS: Tutorial[] = LIST.map((t) =>
  t.stories && !t.ad ? { ...t, stories: { desktop: withBookends(t.stories.desktop), phone: withBookends(t.stories.phone) } } : t,
)

/** On /tutorials. */
export const LIVE_TUTORIALS = TUTORIALS.filter((t) => !t.test)
/**
 * Tutorials that get their own page at /tutorials/<id>: the ones marked `page: true` that are live and built from
 * `stories`. Opt-in on purpose: a page needs real text (learn, steps or captions), not just a summary.
 * scripts/site-urls.mjs (getTutorialPageIds) reads the same `page: true` marks for the sitemap and SSG.
 */
export const TUTORIAL_PAGES = LIVE_TUTORIALS.filter((t) => t.page && t.stories && !t.ad && !t.spot && !t.motion)

export function tutorialPagePath(id: string): string {
  return `/tutorials/${id}`
}

/** On the admin test page only: new or reworked tutorials not moved to /tutorials yet. */
export const TEST_TUTORIALS = TUTORIALS.filter((t) => t.test)

export function searchTutorials(query: string, list: Tutorial[] = LIVE_TUTORIALS): Tutorial[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list.filter((t, index) => {
    if (index === 0) return true // the intro is always first
    const hay = `${t.title} ${t.summary} ${t.category} ${t.tags.join(' ')}`.toLowerCase()
    return words.every((w) => hay.includes(w))
  })
}
