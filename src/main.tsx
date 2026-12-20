import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { installSignupPageTracking } from './lib/signupPages'
import { captureAffiliateRef } from './lib/affiliateRef'

// Landing page and signup page for Admin → Stats → Signups (?lp= and ?from= on app links).
installSignupPageTracking()

// Affiliate ?ref= links: 60-day adr_ref cookie where consent allows, click record.
captureAffiliateRef()

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
