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

export default function middleware(request: Request) {
  return next({ headers: { "Set-Cookie": geoCookieHeader(countryFrom(request)) } });
}
