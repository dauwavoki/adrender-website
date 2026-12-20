import { PageMeta } from '../components/PageMeta'
import { CookieSettingsButton } from '../components/CookieConsent'
import { LegalHeader } from '../components/LegalHeader'

const TITLE = 'Privacy Policy — AdRender'
const DESCRIPTION =
  'How AdRender collects, uses, and protects your data — including Shopify catalog sync, account info, and your rights under our privacy policy.'

export function PrivacyPage() {
  return (
    <div className="legal-doc">
      <PageMeta title={TITLE} description={DESCRIPTION} path="/privacy" />
      <LegalHeader />

      {/* Content */}
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 md:px-6">
        {/* Page title */}
        <div className="mb-10 border-b border-white/[0.06] pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Last updated: 20 December 2026 &nbsp;·&nbsp; Effective: 21 October 2026
          </p>
        </div>

        <div className="space-y-10 text-[15px] leading-relaxed">

          <section id="1" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">1. Introduction</h2>
            <p>ADRENDER LLC, a Florida limited liability company ("AdRender," "we," "us," or "our"), operates the AdRender platform at <a href="https://app.adrender.app" className="text-[#00e5ff] hover:underline">app.adrender.app</a>. This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our Service. By using the Service you agree to the practices described here. Capitalized terms not defined here have the meanings given in our Terms and Conditions at <a href="https://adrender.app/terms" className="text-[#00e5ff] hover:underline">adrender.app/terms</a>. If you installed AdRender through the Shopify App Store, see Section 2.4 for how we handle data from your store.</p>

          </section>

          <section id="2" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">2. Information We Collect</h2>
            <div className="space-y-4">
              <div id="2-1" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">2.1 Information You Provide</h3>
            <div className="space-y-3">
            <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-medium text-zinc-200">Account information:</span> name, email address, and password when you register.</li>
              <li><span className="font-medium text-zinc-200">Brand assets:</span> logos, color palettes, brand documents, product images, and other files you upload to build your brand profile.</li>
              <li><span className="font-medium text-zinc-200">Render inputs:</span> text, reference images, reference videos, and settings you provide when you render an ad.</li>
              <li><span className="font-medium text-zinc-200">Support communications:</span> messages and attachments you send through our in-app support system.</li>
              <li><span className="font-medium text-zinc-200">Payment information:</span> for web-app billing, billing details are collected and processed directly by Stripe. We do not store full card numbers or bank account details. Shopify-billed accounts are charged by Shopify (Section 2.4). We do not store those card details either.</li>
            </ul>
            </div>
              </div>
              <div id="2-2" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">2.2 Information We Collect Automatically</h3>
            <div className="space-y-3">
            <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-medium text-zinc-200">Usage data:</span> pages visited, features used, render history, filter selections, and session duration.</li>
              <li><span className="font-medium text-zinc-200">Device and connection data:</span> IP address, browser type, operating system, and referring URLs.</li>
              <li><span className="font-medium text-zinc-200">Log data:</span> error logs, performance data, and API request logs retained for up to 90 days.</li>
              <li><span className="font-medium text-zinc-200">Advertising pixels:</span> on the marketing site and in the AdRender web application (app.adrender.app), the Meta Pixel and any other advertising pixels we use collect pages viewed, buttons clicked, sign-ups, plan purchases (the plan price, in US dollars), referring URLs, and device and browser data. They only run when your cookie choices allow them. Where advertising cookies are allowed and you enter an email address or phone number on the marketing site or in the web application, Automatic Advanced Matching may send it to Meta. The Meta Pixel is not used when AdRender runs inside the Shopify admin. See Section 7.</li>
            </ul>
            </div>
              </div>
              <div id="2-3" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">2.3 Information From Third Parties</h3>
            <div className="space-y-3">
            <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-medium text-zinc-200">Shopify:</span> if you connect a Shopify store, we receive product names, descriptions, images, variants, pricing, and store metadata via Shopify's API, solely to provide the Service. We do not receive customer payment data or order financial details from Shopify.</li>
              <li><span className="font-medium text-zinc-200">Template library:</span> our template library is built from publicly observed advertising. That material is advertising data, not personal data about you.</li>
            </ul>
            </div>
              </div>
              <div id="2-4" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">2.4 Shopify App Store Installations</h3>
            <div className="space-y-3">
            <p>If you install AdRender from the Shopify App Store, the following applies in addition to the rest of this policy.</p>
            <p>What we receive from Shopify: your shop domain, store metadata, the account-owner flag for the person who has the app open, and product data (names, descriptions, images, variants, and pricing) via Shopify's API, used solely to render ads for your store. We also receive your subscription plan from Shopify so we can apply your plan limits. We do not receive a usage-charge feed. There is no charge on top of the plan price.</p>
            <p>What we do not receive: we do not access, request, or store your customers' personal data, order data, or payment information.</p>
            <p>Billing: if you first signed up by installing the Shopify app, billing and payment processing for that account is handled by Shopify, under Shopify's own privacy practices and terms. AdRender does not process or store that payment information. If you first signed up on the web app, the store uses your web plan and web tokens, and Shopify does not bill you for AdRender.</p>
            <p>Uninstall: we email you straight away. If you reinstall within 48 hours, we keep the store's data as it was. After 48 hours, Shopify asks us to delete the store's data, and we permanently delete that store's brands, ads, products, and tokens. We email you again when that is done. The email includes a link to the Shopify App Store and a link to the web app.</p>
            <p>If you signed up through Shopify and that store was your last store, we also close your AdRender account. If you signed up on the web app first, we do not close your web account. The store's data is still deleted after the 48 hours.</p>
            <p>A later reinstall is a fresh start, on the Free plan, billed through Shopify.</p>
            <p>Choosing Free on the plan page does not uninstall the app and does not, by itself, delete the store's data.</p>
            <p>If the web account linked to an installed store has been deleted, the store owner can ask us to restore it by emailing <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a> during the archive window in Section 5, or can start fresh in the app. Starting fresh is blocked while affiliate commission is unpaid. Staff are told: "The store owner has closed the AdRender account linked to this store. Please ask the store owner."</p>
            <p>Requesting your data: you or Shopify may request access to or deletion of store data at any time. Talk to us through the customer service chat or send us an email at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>. We respond to Shopify's data request and redaction requests within the timeframes Shopify requires.</p>
            </div>
              </div>
            </div>
          </section>

          <section id="3" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">3. How We Use Your Information</h2>
            <div className="space-y-3">
            <p>We use the information we collect to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Create and maintain your account and provide the Service.</li>
              <li>Render image and video ads from your inputs and brand assets.</li>
              <li>Process payments and manage your subscription and token balance.</li>
              <li>Send transactional emails (receipts, plan changes, renewal reminders, support replies, and the account and billing messages described in the Terms).</li>
              <li>Respond to support requests and resolve disputes.</li>
              <li>Detect, investigate, and prevent fraud, abuse, and security incidents.</li>
              <li>Improve and develop the Service, including training internal systems on aggregated, de-identified usage patterns (never on your brand assets or rendered ads without your explicit consent).</li>
              <li>Measure ads and remarket to people who visit the marketing site or use the web application, using advertising pixels such as the Meta Pixel, when their cookie choices allow it.</li>
              <li>Comply with legal obligations.</li>
            </ul>
            <p>On the marketing site and in the web application we use advertising pixels, including the Meta Pixel, to measure our ads and to remarket, as described in Section 7. We do not sell your personal information.</p>
            </div>

          </section>

          <section id="4" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">4. How We Share Your Information</h2>
            <p>We share your information only in the following circumstances:</p>
            <div className="mt-4 space-y-4">
              <div id="4-1" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">4.1 Service Providers (Sub-processors)</h3>
            <p>We use third-party service providers to operate the Service, each processing data only as instructed by us and under confidentiality obligations. These include: database, authentication, and server-side infrastructure providers; application hosting and content delivery providers; payment processing (Stripe, for web-app billing); transactional email delivery; media storage and delivery; and our rendering partners, who receive the inputs needed to render the ad you asked for. Shopify processes payment for Shopify-billed accounts. A current list of specific sub-processors is available as part of our Data Processing Addendum for qualifying business customers — see Section 6.2.</p>
              </div>
              <div id="4-2" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">4.2 Legal Requirements</h3>
            <p>We may disclose information when required by law, court order, or governmental authority, or where we believe disclosure is necessary to protect our rights, your safety, or the safety of others.</p>
              </div>
              <div id="4-3" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">4.3 Business Transfers</h3>
            <p>If AdRender is involved in a merger, acquisition, financing, or sale of assets, your information may be transferred as part of that transaction. We will notify you of any such change and any choices you may have.</p>
              </div>
              <div id="4-4" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">4.4 With Your Consent</h3>
            <p>We may share information for other purposes with your explicit prior consent.</p>
              </div>
              <div id="4-5" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">4.5 Advertising and analytics</h3>
            <p>When your cookie choices allow it (Section 7), we share visit data from the marketing site with advertising and analytics providers so we can measure traffic and ads. Those providers include Meta (Meta Pixel), Google (Google Analytics), and Microsoft (Microsoft Clarity). The web application (app.adrender.app) also uses Google Analytics and the Meta Pixel, so we share the same kind of visit data from it with Google and Meta. Meta and Google receive events such as page views, button clicks, sign-ups and plan purchases (the plan price), and Meta receives, through Automatic Advanced Matching, contact details you type on the marketing site or in the web application, such as an email address or phone number. Meta uses that information to attribute conversions and to reach people with remarketing campaigns. See Section 7.</p>
              </div>
            </div>
          </section>

          <section id="5" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">5. Data Retention</h2>
            <div className="space-y-3">
            <p>We retain your account data and brand assets for as long as your account is active. Cancelling a subscription is not account deletion: you keep the plan until the paid period ends, then the account remains on the Free plan, and we continue to retain the ads, brands, and workspaces, except where Section 2.4 deletes a store's data after uninstall.</p>
            <p>If you delete your account, your login is removed right away and the account is scheduled for permanent deletion. The account is archived for 30 days. During that window you can ask us to restore it. Talk to us through the customer service chat or send us an email at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>. After 30 days, your data is permanently deleted, subject to the exceptions below. After 30 days the deletion is final and no restoration is possible. Deletion is blocked while a payment is past due. You may ask us to delete immediately and skip the 30-day archive by emailing <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a> from your account's email.</p>
            <p>If we terminate your account, we delete or de-identify your personal data and uploaded content within 30 days, except where:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Retention is required to comply with legal obligations.</li>
              <li>Data is needed to resolve open disputes or enforce agreements.</li>
              <li>Data is contained in backup systems (retained up to 12 months in the ordinary course, then overwritten).</li>
              <li>Content has been shared publicly with your consent (for example community template contributions).</li>
            </ul>
            <p>Shopify uninstall is described in Section 2.4. It is not the same as deleting a web account. A web-first person's web account stays when a store is uninstalled. A Shopify-first person's account is closed when their last store is deleted under Section 2.4.</p>
            <p>Log data and usage analytics are retained for up to 90 days in identifiable form and may be retained longer in aggregated, de-identified form.</p>
            </div>

          </section>

          <section id="6" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">6. Your Privacy Rights</h2>
            <div className="space-y-4">
              <div id="6-1" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">6.1 All Users</h3>
            <p>You may access, update, or delete your account information at any time through your account settings, where the account is web-billed. You may also contact us to request access to, correction of, or deletion of your personal data. Deleting your account is described in Section 5 and is not the same as cancelling a subscription. Talk to us through the customer service chat or send us an email at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</p>
              </div>
              <div id="6-2" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">6.2 European Users (GDPR)</h3>
            <div className="space-y-3">
            <p>If you are located in the European Economic Area or United Kingdom, you have the following rights under the General Data Protection Regulation:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-medium text-zinc-200">Right of access:</span> obtain a copy of your personal data.</li>
              <li><span className="font-medium text-zinc-200">Right to rectification:</span> correct inaccurate or incomplete data.</li>
              <li><span className="font-medium text-zinc-200">Right to erasure:</span> request deletion of your data where no overriding legal basis applies.</li>
              <li><span className="font-medium text-zinc-200">Right to restriction:</span> request that we limit processing in certain circumstances.</li>
              <li><span className="font-medium text-zinc-200">Right to data portability:</span> receive your data in a structured, machine-readable format.</li>
              <li><span className="font-medium text-zinc-200">Right to object:</span> object to processing based on legitimate interests.</li>
              <li><span className="font-medium text-zinc-200">Right to withdraw consent:</span> where processing is based on consent, withdraw it at any time without affecting prior processing.</li>
            </ul>
            <p>Our legal bases for processing are: performance of our contract with you (account management, service delivery, billing); our legitimate interests (security, fraud prevention, service improvement); compliance with legal obligations; and your consent where applicable. We rely on your consent for analytics and advertising cookies and for the Meta Pixel: in the UK, the EEA and Switzerland they do not run until you agree, and you can withdraw consent at any time under Cookie settings (Section 7).</p>
            <p>ADRENDER LLC acts as the data controller for personal data processed through the Service. Business customers with a genuine compliance need may contact <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a> to request a Data Processing Addendum; requests are evaluated and fulfilled appropriate to the customer's actual data processing relationship with us.</p>
            </div>
              </div>
              <div id="6-3" className="scroll-mt-24">
                <h3 className="mb-1.5 font-medium text-zinc-200">6.3 California Users (CCPA/CPRA)</h3>
            <div className="space-y-3">
            <p>If you are a California resident, you have the right to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Know what personal information we collect, use, disclose, and sell (we do not sell personal information).</li>
              <li>Request deletion of personal information, subject to certain exceptions.</li>
              <li>Correct inaccurate personal information.</li>
              <li>Opt out of the sale or sharing of personal information. We do not sell personal information. We do share marketing-site and web-application visit data, and contact details you enter there, with Meta for advertising measurement and remarketing (Section 7). You can opt out by turning off advertising cookies under Cookie settings (Section 7), blocking cookies in your browser, adjusting your ad settings on Meta, or emailing <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</li>
              <li>Non-discrimination for exercising your privacy rights.</li>
            </ul>
            <p>Categories of personal information we collect: identifiers (name, email, IP address); commercial information (subscription and payment records); internet or network activity (usage logs); and user content (brand assets, text you submit, reference files, rendered ads). To submit a CCPA request, contact <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</p>
            </div>
              </div>
            </div>
          </section>

          <section id="7" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">7. Cookies and tracking</h2>
            <div className="space-y-3">
            <p>This marketing site (adrender.app) can use analytics, advertising pixels, and similar tracking technologies. We use Google Analytics and Microsoft Clarity to understand how the site is used. We use the Meta Pixel to measure our ads, see which visits came from an ad, and reach people again with remarketing campaigns. These tools set cookies and send information such as the page you viewed, your IP address, browser type, and referring URL to the provider.</p>
            <p><span className="font-medium text-zinc-200">Your choices.</span> When you first visit from the United Kingdom, the European Economic Area, Switzerland, or another place where we ask first (we tell this from your approximate location, which our hosting provider works out from your IP address, and from your device's time zone; if we can't tell, we ask first), we show a cookie banner. Analytics and advertising tools do not load until you agree, and "Reject all" is as easy as "Accept all". Elsewhere they are on by default and you can turn them off at any time. Either way, you can change your choice whenever you like under <CookieSettingsButton className="text-[#00e5ff] hover:underline" />, also linked in the site footer. Turning a category off stops it and removes its cookies from your browser. Your choice applies to both adrender.app and app.adrender.app.</p>
            <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-medium text-zinc-200">Necessary:</span> <code>adr_consent</code> remembers your cookie choice for up to 6 months. <code>adr_geo</code> holds the country our hosting provider works out from your IP address, so we know whether to ask first; it is deleted when you close your browser. The web application also uses a sign-in cookie or browser storage so you stay signed in. These are always on, because the Service needs them.</li>
              <li><span className="font-medium text-zinc-200">Analytics:</span> Google Analytics (<code>_ga</code>, <code>_ga_*</code>, up to 2 years) on the marketing site and in the web application, and Microsoft Clarity (<code>_clck</code>, up to 1 year; <code>_clsk</code>, 1 day) on the marketing site.</li>
              <li><span className="font-medium text-zinc-200">Advertising:</span> the Meta Pixel (<code>_fbp</code> and <code>_fbc</code>, up to 90 days) on the marketing site and in the web application, and <code>adr_ref</code> (up to 60 days), our own cookie that remembers which affiliate partner's link brought you here, so that partner can be credited if you sign up or buy a plan.</li>
            </ul>
            <p>When advertising cookies are allowed, we use Automatic Advanced Matching. Automatic Advanced Matching uses customer data provided to us, like an email address or phone number, to match visitors to Meta users. This attributes more conversions to our ads so we can reach more people with remarketing campaigns. <a href="https://www.facebook.com/business/help/611774685654668" className="text-[#00e5ff] hover:underline" target="_blank" rel="noopener noreferrer">Learn more</a>.</p>
            <p>In the AdRender web application (<a href="https://app.adrender.app" className="text-[#00e5ff] hover:underline">app.adrender.app</a>), when your choices allow them, Google Analytics helps us understand how the product is used, and the Meta Pixel records the pages you view, the buttons you click, when you create an account, and when you buy a plan (the plan price, not your payment details). Automatic Advanced Matching may send an email address you type in the app to Meta. When AdRender is used embedded inside the Shopify admin, authentication uses Shopify session tokens rather than that lasting sign-in cookie. The embedded app uses one first-party cookie to preserve your store context while navigating within the embedded admin. It does not use Google Analytics or the Meta Pixel, and it does not rely on third-party cookies or browser local storage. For full details on data collected within the application, see Section 2 (Information We Collect) above.</p>
            <p><span className="font-medium text-zinc-200">Affiliate referrals.</span> When you follow an affiliate partner's link (a link with <code>?ref=</code> and the partner's code), we record the click: the partner's code, the time, the page you landed on, the site that sent you, your approximate country, and a one-way code made from your IP address and browser that changes every day, so we can spot repeated or automated clicks. We do not keep your IP address. Where your choices allow advertising cookies, the <code>adr_ref</code> cookie remembers the link for up to 60 days. If you create an account, we save the partner's code with your account, so the partner can be credited when you first buy a plan. Partners see only totals (clicks, sign-ups and paying customers), never who you are. We do this under our legitimate interest in running our affiliate program.</p>
            <p>To tell which ad or page brought you to AdRender, we pass a short source tag (for example a campaign code or the <code>utm_</code> values in the link you followed) from the marketing site to the web application and save it with your account when you sign up. This uses no third-party cookies.</p>
            <p>We do not sell personal information. You may also block cookies in your browser settings. Blocking the sign-in cookie will prevent you from staying signed in to the application. You can also limit how Meta uses this data in your Facebook or Instagram settings, or contact us at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</p>
            </div>

          </section>

          <section id="8" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">8. International Data Transfers</h2>
            <p>AdRender is based in the United States. If you use the Service from outside the United States, your information will be transferred to and processed in the United States and in other countries where our service providers operate. Where required by applicable law (including GDPR), we ensure appropriate safeguards are in place for international transfers, including Standard Contractual Clauses where applicable.</p>

          </section>

          <section id="9" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">9. Children's Privacy</h2>
            <p>The Service is not directed to individuals under 18 years of age. We do not knowingly collect personal information from children. If we learn that we have collected personal information from a child under 18, we will delete it promptly. If you believe we may have collected information from a minor, contact us at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</p>

          </section>

          <section id="10" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">10. Security</h2>
            <p>We implement industry-standard technical and organizational measures to protect your information, including encryption in transit (TLS), encrypted storage, access controls, and monitoring. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security and are not responsible for unauthorized access resulting from circumstances beyond our reasonable control.</p>

          </section>

          <section id="11" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">11. Third-Party Links</h2>
            <p>The Service may contain links to third-party websites and services, including Shopify and Meta. We are not responsible for the privacy practices of those third parties. We encourage you to review their privacy policies before providing any information to them.</p>

          </section>

          <section id="12" className="scroll-mt-24">
            <h2 className="mb-3 text-lg font-semibold text-white">12. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of material changes by email or in-platform notification before the change becomes effective. The "Last updated" date at the top of the live page reflects the most recent published revision. Continued use of the Service after changes become effective constitutes acceptance.</p>

          </section>

          <section id="13" className="scroll-mt-24 rounded-xl border border-white/[0.08] bg-[#12121a] p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">13. Contact</h2>
            <p className="mb-4 text-zinc-400">For privacy questions, data requests, or to report a privacy concern:</p>
            <address className="not-italic space-y-1 text-zinc-300">
              <p className="font-medium text-white">ADRENDER LLC</p>
              <p>1065 SW 8th Street, Suite 2325</p>
              <p>Miami, FL 33130</p>
              <p>United States</p>
              <p>Talk to us through the customer service chat or send us an email at <a href="mailto:info@adrender.app" className="text-[#00e5ff] hover:underline">info@adrender.app</a>.</p>
            </address>
            <p className="mt-4 text-zinc-400">For GDPR-related inquiries or to request a Data Processing Addendum, use that same address.</p>
          </section>

        </div>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-white/[0.06] py-6 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} ADRENDER LLC. All rights reserved.
        <span className="mx-2">·</span>
        <CookieSettingsButton className="text-xs text-zinc-600 hover:underline" />
      </footer>
    </div>
  )
}
