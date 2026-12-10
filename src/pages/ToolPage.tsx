import { Navigate, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { ToolArticle } from '../components/site/ToolArticle'
import { getToolBySlug, toolPath } from '../data/tools'
import { absoluteSiteUrl } from '../lib/site'
import { TOOL_COMPONENTS } from '../tools'

/** Template for every tool page: heading, the tool's own component, closing CTA. */
export function ToolPage() {
  const { slug } = useParams<{ slug: string }>()
  const tool = slug ? getToolBySlug(slug) : undefined
  const Tool = tool ? TOOL_COMPONENTS[tool.slug] : undefined

  if (!tool || !Tool) return <Navigate to="/tools" replace />

  const url = absoluteSiteUrl(toolPath(tool.slug))
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.title,
      description: tool.description,
      url,
      applicationCategory: 'BusinessApplication',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AdRender', item: absoluteSiteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Free tools', item: absoluteSiteUrl('/tools') },
        { '@type': 'ListItem', position: 3, name: tool.title, item: url },
      ],
    },
  ]).replace(/</g, '\\u003c')

  return (
    <>
      <PageMeta title={`${tool.title} — AdRender`} description={tool.description} path={toolPath(tool.slug)} />
      {tool.review ? <meta name="robots" content="noindex, nofollow" /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <ToolArticle tool={tool} />
    </>
  )
}
