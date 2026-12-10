import { Navigate, useParams } from 'react-router-dom'
import { GuideArticle } from '../components/site/GuideArticle'
import { PageMeta } from '../components/PageMeta'
import { getGuideBySlug, guideJsonLd, guidePath } from '../data/guides'

export function GuidePage() {
  const { slug } = useParams<{ slug: string }>()
  const guide = slug ? getGuideBySlug(slug) : undefined

  if (!guide) return <Navigate to="/guides" replace />

  return (
    <>
      <PageMeta
        title={`${guide.title} — AdRender Guides`}
        description={guide.description}
        path={guidePath(guide.slug)}
        ogType="article"
      />
      {guide.review ? <meta name="robots" content="noindex, nofollow" /> : null}
      {guideJsonLd(guide).map((doc, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: doc }} />
      ))}
      <GuideArticle guide={guide} />
    </>
  )
}
