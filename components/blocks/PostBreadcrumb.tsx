import Link from 'next/link'

interface Post {
  title: string
  slug: { current: string }
}

interface Props {
  currentTitle: string
  currentTier?: number | string
  ctxT1?: Post
  ctxClusterPosts?: { title: string; slug: { current: string }; tier?: number | string }[]
}

export default function PostBreadcrumb({
  currentTitle,
  currentTier,
  ctxT1,
  ctxClusterPosts = [],
}: Props) {
  const tier = String(currentTier || '2')
  const isT3 = tier === '3'
  const clusterT2 = ctxClusterPosts.find(p => String(p.tier) === '2')

  const crumbs = [
    { title: 'Home', href: '/' },
    ...(ctxT1 ? [{ title: ctxT1.title, href: `/blog/${ctxT1.slug?.current}` }] : []),
    ...(isT3 && clusterT2 ? [{ title: clusterT2.title, href: `/blog/${clusterT2.slug?.current}` }] : []),
    { title: currentTitle, href: null },
  ]

  return (
    <nav className="post-breadcrumb" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => (
        <span key={i} className="post-bc-crumb">
          {i > 0 && <span className="post-bc-sep">›</span>}
          {crumb.href
            ? <Link href={crumb.href} className="post-bc-link">{crumb.title}</Link>
            : <span className="post-bc-current">{crumb.title}</span>
          }
        </span>
      ))}
    </nav>
  )
}
