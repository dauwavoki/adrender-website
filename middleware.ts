import { next } from "@vercel/functions";

/**
 * Tells the cookie consent loader in index.html which country a visitor is in.
 *
 * Vercel Routing Middleware (not Next.js). Vercel adds the visitor's country,
 * from their IP address, as the x-vercel-ip-country request header. We copy it
 * into a short-lived first-party cookie, adr_geo, on every page request, so the
 * inline loader can read it before any tag loads. The loader asks for consent
 * first when the country or the device time zone is in the UK, EEA or
 * Switzerland. A missing or malformed country becomes XX, which the loader
 * treats as unknown and therefore also asks first.
 *
 * The cookie is necessary (it only decides whether to ask), lasts for the
 * browser session, and is not used for tracking. Static files are skipped.
 */

export const config = {
  matcher: ["/((?!assets/|.*\\..*).*)"],
};

const GEO_COOKIE = "adr_geo";

export function countryFrom(request: Request): string {
  const raw = (request.headers.get("x-vercel-ip-country") ?? "").trim().toUpperCase();
  return /^[A-Z]{2}$/.test(raw) ? raw : "XX";
}

export function geoCookieHeader(country: string): string {
  return `${GEO_COOKIE}=${country}; Path=/; SameSite=Lax; Secure`;
}

/**
 * Affiliate link cookie, same as app.adrender.app's middleware. A page request
 * with ?ref=CODE sets adr_ref on .adrender.app for 60 days, value
 * v1.<CODE>.<clickId>.<unix seconds>; last click wins. Set by the server
 * because Safari caps cookies written by page scripts at 7 days.
 *
 * Marketing cookie: set here only when a saved adr_consent has marketing on,
 * or there is no saved choice and the country is outside the UK/EEA/
 * Switzerland list (XX = unknown = ask first). src/lib/affiliateRef.ts
 * re-checks with the device time zone, removes it if consent is needed after
 * all, writes it after an Accept, and records the click.
 */
const REF_COOKIE = "adr_ref";
const REF_MAX_AGE = 60 * 60 * 24 * 60;
const REF_CODE_PATTERN = /^[A-Za-z0-9_-]{2,40}$/;
const OPT_IN_COUNTRIES = new Set(
  (
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE " +
    "IS LI NO GB CH GI JE GG IM AX GF GP MQ RE YT MF"
  ).split(" "),
);

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0 || trimmed.slice(0, eq) !== name) continue;
    try {
      return decodeURIComponent(trimmed.slice(eq + 1).trim());
    } catch {
      return null;
    }
  }
  return null;
}

export function marketingAllowedOnServer(request: Request, country: string): boolean {
  const consent = readCookie(request.headers.get("cookie"), "adr_consent");
  if (consent) {
    const parts = consent.split(".");
    if (parts[0] === "v1") return parts[2] === "m1";
  }
  return country !== "XX" && !OPT_IN_COUNTRIES.has(country);
}

export function refCookieHeader(request: Request, country: string): string | null {
  const url = new URL(request.url);
  const code = (url.searchParams.get("ref") ?? "").trim();
  if (!REF_CODE_PATTERN.test(code)) return null;
  if (!marketingAllowedOnServer(request, country)) return null;
  const domain = /(^|\.)adrender\.app$/.test(url.hostname) ? "; Domain=adrender.app" : "";
  const at = Math.floor(Date.now() / 1000);
  return `${REF_COOKIE}=v1.${code}.${crypto.randomUUID()}.${at}; Max-Age=${REF_MAX_AGE}; Path=/; SameSite=Lax; Secure${domain}`;
}

export default function middleware(request: Request) {
  const country = countryFrom(request);
  const headers = new Headers();
  headers.append("Set-Cookie", geoCookieHeader(country));
  const ref = refCookieHeader(request, country);
  if (ref) headers.append("Set-Cookie", ref);
  return next({ headers });
}
