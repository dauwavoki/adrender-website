import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CookieConsent } from './components/CookieConsent'
import { HashScroll } from './components/HashScroll'
import { Layout } from './components/Layout'
import { ArticlesReviewPage } from './pages/ArticlesReviewPage'
import { GuidePage } from './pages/GuidePage'
import { GuidesIndexPage } from './pages/GuidesIndexPage'
import { ToolPage } from './pages/ToolPage'
import { ToolsIndexPage } from './pages/ToolsIndexPage'
import { TutorialPage } from './pages/TutorialPage'
import { AffiliatesPage } from './pages/AffiliatesPage'
import { PartnersPage } from './pages/PartnersPage'
import { BlogCoverShotPage } from './pages/BlogCoverShotPage'
import { BlogIndexPage } from './pages/BlogIndexPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { ChangelogPage } from './pages/ChangelogPage'
import { ContactPage } from './pages/ContactPage'
import { AboutPage } from './pages/AboutPage'
import { FaqPage } from './pages/FaqPage'
import { HomePage } from './pages/HomePage'
import { TermsPage } from './pages/TermsPage'
import { TutorialsPage } from './pages/TutorialsPage'
import { TutorialsTestPage } from './pages/TutorialsTestPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { VsPage } from './pages/VsPage'
import { SolutionRoutePage } from './pages/SolutionPage'
import { SolutionsIndexPage } from './pages/SolutionsIndexPage'
import { LpPage } from './pages/LpPage'
import { allComparisons } from './data/comparisons'
import { landingPages } from './data/landingPages'
import { solutions } from './data/solutions'
import { SiteThemeProvider } from './hooks/useSiteTheme'

/** Shared route tree — used by the browser SPA and by SSG via StaticRouter. */
export function AppRoutes() {
  return (
    <SiteThemeProvider>
      <Routes>
        {/* Dev-only stage for npm run blog:cover. Not prerendered. */}
        {import.meta.env.DEV ? <Route path="internal/blog-cover" element={<BlogCoverShotPage />} /> : null}

        {/* Public standalone pages — no Layout chrome */}
        <Route path="terms" element={<TermsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        {/* Admin test page for tutorials: logo-only header, noindex. Permanent. */}
        <Route path="tutorials-test" element={<TutorialsTestPage />} />
        {/* Admin review list for guides and tools with review: true. Logo-only header, noindex, not linked. */}
        <Route path="articles-review" element={<ArticlesReviewPage />} />

        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="affiliates" element={<AffiliatesPage />} />
          <Route path="partners" element={<PartnersPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="blog" element={<BlogIndexPage />} />
          <Route path="changelog" element={<ChangelogPage />} />
          <Route path="tutorials" element={<TutorialsPage />} />
          <Route path="tutorials/:id" element={<TutorialPage />} />
          <Route path="guides" element={<GuidesIndexPage />} />
          <Route path="guides/:slug" element={<GuidePage />} />
          <Route path="tools" element={<ToolsIndexPage />} />
          <Route path="tools/:slug" element={<ToolPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          {/* Explicit paths preserve /vs-adcreative URLs under StaticRouter + BrowserRouter. */}
          {allComparisons.map((c) => (
            <Route key={c.slug} path={`vs-${c.slug}`} element={<VsPage slug={c.slug} />} />
          ))}
          <Route path="solutions" element={<SolutionsIndexPage />} />
          {solutions.map((s) => (
            <Route key={s.slug} path={`solutions/${s.slug}`} element={<SolutionRoutePage slug={s.slug} />} />
          ))}
          {landingPages.map((p) => (
            <Route key={p.slug} path={`lp/${p.slug}`} element={<LpPage slug={p.slug} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </SiteThemeProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <HashScroll />
      <AppRoutes />
      <CookieConsent />
    </BrowserRouter>
  )
}
