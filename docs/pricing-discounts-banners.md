# Pricing, tokens, discounts, banners and founder seats

The one place to look up how prices, tokens, discounts, the promo banner and the founder seats work on adrender.app.
Started Dec 8, 2026. Update this file with every change to any of them.

Where the live values are kept in code (website repo `dauwavoki/adrender-website`):

| What | File |
|---|---|
| Plan prices, tokens, plan features, taglines | `src/data/pricing.ts` |
| Token rates, top-up packs, model names | `src/components/TokenBuys.tsx` (`TOKEN_BUYS`) |
| Promo banner: text, discount, affiliate code, end date, on/off | `src/data/banner.ts` |
| Promo code box | `src/components/PromoCodeBox.tsx` |
| Promo code lookup | `src/lib/promoCode.ts` |
| Founder seats: prices, seat limits, on/off | `src/data/founder.ts` (added on branch `feat/founder-seats-discount-button`) |
| Founder seats card | `src/components/FounderSeats.tsx` |
| Pricing section (cards, Monthly/Annual switch) | `src/components/Pricing.tsx` |
| Add Discount! button | `src/components/AddDiscountButton.tsx` |
| AppSumo deal banner: link, copy, on/off | `src/data/appsumo.ts`, `src/components/AppSumoBanner.tsx` |
| Banner on screen | `src/components/BetaBanner.tsx`, `src/components/BannerDither.tsx` |

The app (repo `dauwavoki/AdRender`) holds what is actually charged: Stripe prices, the `subscription_tiers` table, and affiliate codes and campaigns (Admin → Affiliates). The website only shows prices. If the two ever differ, the app is right and the website must be fixed.

---

## 1. Plans (web app, Stripe)

| Plan | Monthly | Annual (20% off) | Tokens / month | Monthly × 12 |
|---|---|---|---|---|
| Free | $0 | – | 12 | – |
| Solo | $19 | $182 | 150 | $228 |
| Growth | $49 | $470 | 400 | $588 |
| Pro | $99 | $950 | 1,000 | $1,188 |
| Scale | $299 | $2,870 | 3,500 | $3,588 |

- Annual price = monthly × 12 × 0.8, rounded down to the dollar (Solo 182.40 → 182, Growth 470.40 → 470, Pro 950.40 → 950, Scale 2,870.40 → 2,870).
- Annual plans get **2 months of token carry-over**: unused plan tokens can roll forward, up to two months' worth.
- Monthly plans have no carry-over on the web app (plan tokens reset each month). Shopify plans have their own rollover rule (see the app FAQ).
- Free gets 12 tokens every month, topped up to 12 and never stacked.
- Plan cards say "Up to N image ads, or up to N video ads" (never "at least").

## 2. Tokens

- 1 token = one 1K Standard image ad. Everything else is set in `TOKEN_BUYS`.
- Image ads (tokens per ad): Standard 1K 1 / 2K 2 / 4K 4; Pro 1K 2 / 2K 4 / 4K 8. Image size never changes the price, only tier and resolution do.
- Video ads (tokens per second): Standard 480p Flash 3, 480p 5, 720p Flash 6, 720p 8, 1080p 13, 4K 22. Pro 480p Flash 6, 480p 7, 720p Flash 9, 720p 11, 1080p 16, 4K 27.
- Top-ups: $12 / 100, $30 / 300, $75 / 900, $180 / 2,400, $400 / 6,000, $750 / 12,000. Top-up tokens never expire, are non-refundable once bought, and are never removed on plan changes. No top-ups in the Shopify app.

**Cost rule for money maths:** every token is counted as costing us **$0.06** (worst case, the most expensive render cost per token). Stripe takes 2.9% + $0.30 per card charge (standard US card rate; other cards can cost more).

What a token sells for, per plan:

| Where the token comes from | $ per token |
|---|---|
| Solo monthly ($19 / 150) | $0.1267 |
| Growth monthly ($49 / 400) | $0.1225 |
| Pro monthly ($99 / 1,000) | $0.0990 |
| Scale monthly ($299 / 3,500) | $0.0854 |
| Solo founder ($99 / 1,800 a year) | **$0.0550** (lowest we sell) |
| Growth founder ($299 / 4,800 a year) | $0.0623 |

## 3. Discounts (affiliate codes)

- Every site discount is an affiliate code from Mark's in-house affiliate account (adrender.admin@gmail.com), set up in Admin → Affiliates. The website never invents a discount; it only shows and passes on a code.
- Codes give **X% off the first month of a monthly plan**. Annual plans get no code discount (they are already 20% off).
- The code travels to the app as `?ref=CODE` on the sign-up link (`getAppUrl` / `getSignupUrl` in `src/lib/appUrl.ts`). While the holiday banner is on, the code is not shown as visible text. When the banner is hidden, a typed or auto-filled code may show as visible text in the promo code box.
- No discount ever applies to the founder seats. Founding seats still earn affiliates **$30** (Solo) or **$60** (Growth), paid once, when the customer comes through the referral link.

## 4. Promo banner

- Text, discount and code live in `src/data/banner.ts`. Change them there only; the banner and the Add Discount! button both read from that file.
- `banner.show` is the on/off switch. It is **false** from Dec 30, 2026: the holiday banner and the Add Discount! button are hidden, and the promo code box takes the button's place. Set `show` back to `true` and a future `endsAt` to bring both back. Nothing was deleted.
- Current banner copy (from Dec 18, 2026): **"Holiday prices"**, **50% off your first month**, same code `BLACKFRIDDZF` as the Black Friday + Cyber Monday banner it replaced, last day **Dec 31, 2026** (end of day, New York time).
- 50% off the first month on each plan: Solo $9.50, Growth $24.50, Pro $49.50, Scale $149.50 (then the normal monthly price).
- Look: holiday-colour pixel dither (`BannerDither`: deep red, pine green and gold over dark evergreen) with a dark evergreen pill holding the text and the discount in gold. The same dither runs in the Add Discount! button and the "discounted price" underline. While `banner.show` is false, that underline uses the brand colours from before Dec 18, 2026 (blue `[31, 95, 214]`, violet `[115, 64, 212]`, orange `[232, 101, 15]` over near-black `[14, 13, 18]`). The holiday colours stay in `BannerDither.tsx` and come back with the banner.
- Behaviour: shows at the top on page load and scrolls away with the page. Scroll up and it slides back down to sit directly above the sticky header (both stay stuck at the top). Scroll down and it slides away. At the very top of the page it is in its normal place. Hover or focus on the Add Discount! button fires the window event `adrender:banner-peek` and slides the banner in the same way. It stays while the pointer is on the button and slides away about 1.5s after the pointer leaves, unless you are scrolling up. The motion is a slide (no fade). The page content does not jump. `prefers-reduced-motion` shows and hides it instantly.
- When `show` is false, or `endsAt` has passed, the banner and the Add Discount! button are both hidden, and none of the scroll behaviour runs.

## 5. Add Discount! button (pricing section)

Shown only while `banner.show` is true.

- Sits before the Monthly/Annual switch. Box styled like the switch; inside, a black pill saying **"Add Discount!"** with the banner's dither animation around it.
- Hover or focus: dispatches `adrender:banner-peek` so the banner slides back into view at the top (that is where the offer details are). It slides away about 1.5s after the pointer leaves, unless you are scrolling up.
- Click: on Monthly, every paid card's price is struck through, made smaller and moved under; the discounted first-month price pops in with a "discounted price" label, underlined by a thin line running the banner animation. All Start free buttons then carry the banner's code (`?ref=`). The pill then reads **"Discount added"** (same width, so nothing jumps). Click again to remove it and it reads "Add Discount!" again.
- Annual selected: the button is darkened and can't be clicked (codes are monthly only).
- Free card never changes.

## 5b. Promo code box (pricing section)

Shown while `banner.show` is false, in the same spot as Add Discount! (before the Monthly/Annual switch). Same height (44px), radius and background as the switch. No dither animation.

- Empty: a field labelled Promo code, placeholder "Promo code", and an Apply button. Enter also applies.
- Checking: Apply is disabled. The box keeps its width.
- Applied: shows the code and "X% off first month" from the lookup, with a small remove button.
- Not valid: "That code isn't active."
- Lookup failed: "We couldn't check that code. Please try again."
- Wrong code or failed lookup: on desktop the message sits under the box without moving the Monthly/Annual switch or the plan cards. On phones, where the row wraps, the message stays in the normal flow.
- Annual selected: greyed out with opacity 0.55. No message under the box. Empty, the placeholder reads "Monthly plans only". Applied, "Monthly plans only" replaces "50% off first month". Screen readers still hear "Codes work on monthly plans".
- Messages are announced to screen readers. Clicking Monthly or Annual does not move the switch or the cards.

Lookup: `src/lib/promoCode.ts` posts `{ "p_code": "THECODE" }` to `{VITE_SUPABASE_URL}/rest/v1/rpc/affiliate_code_offer`. One row `{ code, discount_percent }` means the code is active; an empty list means it is not. The code must match `/^[A-Za-z0-9_-]{2,40}$/` before the call. `discount_percent` may be a number or a string, and must be above 0 and up to 100.

Automatic fill-in: after the page has mounted, the box reads `currentAffiliateRef()`. If there is a code, it looks it up. A valid code is filled in and applied with no click. An invalid code or a failed lookup leaves the box empty and shows no error. This runs in an effect so prerendered pages do not hydrate with a filled box. The box never writes or deletes the `adr_ref` cookie.

When a code is applied and Monthly is selected, paid cards show the discounted first-month price the same way Add Discount! does, using the percent from the lookup. The Free card never changes. Start free links on the plan cards carry `?ref=CODE` through `withRef()`. On Annual, prices stay normal and the links keep the code. Removing the code puts prices back. If the visitor came from an affiliate link, the links still carry that affiliate's ref.

## 6. Monthly / Annual switch

- The "20% off" badge sits on or over the Annual button.
- "+ 2 months token carry-over" is grey until hovered, and shows in full colour while Annual is selected.

## 7. Founder seats (web app only, Dec 2026)

A MailKite-style offer: a full plan for one year at a founder price. Nothing is removed: same features, same tokens as the normal plan.

| | Solo founder | Growth founder |
|---|---|---|
| Price for the first year | **$99** | **$299** |
| Shown against (monthly × 12) | ~~$228~~ | ~~$588~~ |
| You save | $129 (56.6%) | $289 (49.1%) |
| Works out to | $8.25 a month | $24.92 a month |
| Tokens | 150 a month (1,800 in the year) | 400 a month (4,800 in the year) |
| Seats | 100 | 100 (counted separately) |
| After the first year | Solo monthly, $19/mo | Growth monthly, $49/mo |

Rules:
- Framed only against the monthly rate ("$228 a year at Solo's monthly rate"), never against the annual price, because the plan continues as a monthly plan.
- The card promises founders **"Early access to new AI models and skills"** (replaced "No watermarks", Dec 8 2026). This is a promise: new models/skills must reach founder accounts first. The app needs a way to do that (part of the founder app build).
- The carry-over line is the highlighted line on the card.
- Founders get the annual 2-month token carry-over during their founder year. It **stops** when the plan turns monthly: carried-over plan tokens do not move into the monthly plan.
- First year only. It then renews automatically at the regular monthly price. Checkout line: "$99 charged today · then $19/mo after your first year · cancel anytime" (Growth: "$299 charged today · then $49/mo after your first year · cancel anytime").
- Any plan change during the founder year ends the founder deal: what they paid is kept (no credit) and they pay the new plan's normal price.
- Not open to affiliate codes or the banner discount. Founding seats earn affiliates $30 for each Solo seat and $60 for each Growth seat, paid once, when the customer comes through the referral link. Founding seat checkout doesn't take codes.
- Web app only (desktop and phone). Shopify is on hold: Shopify discounts start from the next billing cycle, so it would need private plans (store added by hand in the Partner Dashboard) and a way to move the store to normal pricing after a year. Not decided.
- Rendered by `src/components/FounderSeats.tsx` inside the pricing section when `founder.show` is true.
- The "X of 100 claimed" counter shows "0 of 100 claimed · 100 left" for each plan until the app checkout exists (set in `src/data/founder.ts`, `claimed`). After that it must read real numbers from the app.
- Charged through its own Stripe setup in the app (not an affiliate code). **Not built yet.** The website card is off (`founder.show = false`) on `main` until the app checkout is live. The Add Discount! button, banner scroll-up, Annual badge and Scale tagline went live without it (Dec 9 2026).
- Runs alongside AppSumo, as long as AppSumo's partner rules allow it (to check before AppSumo goes live).

Money check (every founder uses every token, $0.06 per token, Stripe 2.9% + $0.30):

| | Solo founder | Growth founder |
|---|---|---|
| Paid | $99.00 | $299.00 |
| Stripe fee | $3.17 | $8.97 |
| We keep | $95.83 | $290.03 |
| Worst-case token cost | $108.00 | $288.00 |
| Result per seat, all tokens used | **−$12.17** | **+$2.03** |
| Result per seat, half the tokens used | +$41.83 | +$146.03 |
| All 100 seats, all tokens used | −$1,217.10 | +$202.90 |

Mark accepted the small worst-case loss on Solo (Dec 8, 2026): profit is counted on overall usage.
Note: the Solo founder token ($0.055) is below the $0.06 worst-case cost, so a founder who only renders the lowest-margin items (1080p/4K video) can cost slightly more than they paid. Accepted.

## AppSumo deal banner

- Added Dec 20, 2026, when the AdRender deal went live on AppSumo (Radar, from $49 paid once, three license tiers).
- A full-width row in AppSumo's colours (deep green, yellow button, "AppSumo | Radar" wordmark as text, not their logo file) at the very bottom of the pricing section, under the plans, founder seats and token buys. Because it lives in `Pricing.tsx` it shows on the home page and every `/lp/` page.
- Whole row links to Mark's AppSumo partner link (`href` in `src/data/appsumo.ts`), new tab, `rel="noopener"`. Buyers new to AppSumo who come through that link count at the partner rate.
- Turn it off with `show: false` in `src/data/appsumo.ts` when the deal ends.
- Copy (Dec 20, 2026, approved by Mark): heading "AdRender lifetime deal on AppSumo", line "Lifetime access from $49, paid once. Three license tiers to pick from.", button "Get lifetime access".
- AppSumo OK'd the founder seats offer running alongside the deal (by email, Dec 2026).
