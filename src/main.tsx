import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { installSignupPageTracking } from './lib/signupPages'

// Landing page and signup page for Admin → Stats → Signups (?lp= and ?from= on app links).
installSignupPageTracking()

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
