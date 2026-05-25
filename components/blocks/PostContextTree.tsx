import Link from 'next/link'

interface Post {
  title: string
  slug: { current: string }
  tier?: number | string
}

interface T2Branch extends Post {
  firstChild?: Post
}

interface Props {
  currentTitle: string
  currentSlug: string
  currentTier?: number | string
  ctxT1?: Post
  ctxClusterPosts?: Post[]
  ctxT2Branches?: T2Branch[]
}

function TierBadge({ tier }: { tier?: number | string }) {
  const t = String(tier || '2')
  const map: Record<string, { label: string; cls: string }> = {
    '1': { label: 'Foundations',   cls: 'ctx-badge--1' },
    '2': { label: 'Deep Dive',     cls: 'ctx-badge--2' },
    '3': { label: 'Action Guide',  cls: 'ctx-badge--3' },
  }
  const { label, cls } = map[t] || { label: `Tier ${t}`, cls: '' }
  return <span className={`ctx-badge ${cls}`}>{label}</span>
}

function BranchCard({ post, tier }: { post: Post; tier?: number | string }) {
  return (
    <Link href={`/blog/${post.slug?.current}`} className="ctx-branch-card">
      <TierBadge tier={tier || post.tier} />
      <span className="ctx-card-title">{post.title}</span>
    </Link>
  )
}

function CurrentCard({ title, tier }: { title: string; tier?: number | string }) {
  const t = String(tier || '2')
  return (
    <div className={`ctx-branch-card ctx-branch-card--current ctx-branch-card--t${t}`}>
      <TierBadge tier={tier} />
      <span className="ctx-card-title">{title}</span>
      <span className="ctx-here">You are here</span>
    </div>
  )
}

function LeafCard({ post, isCurrent }: { post: Post; isCurrent?: boolean }) {
  if (isCurrent) {
    return (
      <div className="ctx-leaf ctx-leaf--current">
        <span className="ctx-leaf-title">{post.title}</span>
        <span className="ctx-here">You are here</span>
      </div>
    )
  }
  return (
    <Link href={`/blog/${post.slug?.current}`} className="ctx-leaf ctx-leaf--link">
      <span className="ctx-leaf-title">{post.title}</span>
    </Link>
  )
}

export default function PostContextTree({
  currentTitle,
  currentSlug,
  currentTier,
  ctxT1,
  ctxClusterPosts = [],
  ctxT2Branches = [],
}: Props) {
  const tier = String(currentTier || '2')
  const isT3 = tier === '3'

  // Derive from cluster posts
  const clusterT2 = ctxClusterPosts.find(p => String(p.tier) === '2')
  const clusterT3s = ctxClusterPosts.filter(p => String(p.tier) === '3')

  // Left/right T2 branches
  const branchLeft  = ctxT2Branches[0]
  const branchRight = ctxT2Branches[1]

  // Breadcrumb
  const breadcrumbs = [
    { title: 'Home', href: '/' },
    ...(ctxT1 ? [{ title: ctxT1.title, href: `/blog/${ctxT1.slug?.current}` }] : []),
    ...(isT3 && clusterT2 ? [{ title: clusterT2.title, href: `/blog/${clusterT2.slug?.current}` }] : []),
    { title: currentTitle, href: null },
  ]

  const showDiagram = ctxT1 || branchLeft || branchRight

  return (
    <div className="ctx-wrap">

      {/* Breadcrumb */}
      <nav className="ctx-breadcrumb" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="ctx-crumb">
            {i > 0 && <span className="ctx-sep">›</span>}
            {crumb.href
              ? <Link href={crumb.href} className="ctx-crumb-link">{crumb.title}</Link>
              : <span className="ctx-crumb-current">{crumb.title}</span>
            }
          </span>
        ))}
      </nav>

      {showDiagram && (
        <div className="ctx-diagram">

          {/* Row 1 — T1 header */}
          {ctxT1 && (
            <div className="ctx-t1-row">
              <Link href={`/blog/${ctxT1.slug?.current}`} className="ctx-t1-card">
                <TierBadge tier="1" />
                <span className="ctx-card-title">{ctxT1.title}</span>
              </Link>
            </div>
          )}

          {/* Rows 2+3 — 3 branch columns */}
          <div className="ctx-branches">

            {/* LEFT branch */}
            <div className="ctx-branch ctx-branch--side">
              {branchLeft && (
                <>
                  <BranchCard post={branchLeft} tier="2" />
                  <div className="ctx-leaves">
                    {branchLeft.firstChild && (
                      <LeafCard post={branchLeft.firstChild} />
                    )}
                  </div>
                </>
              )}
            </div>

            {/* CENTER branch */}
            <div className="ctx-branch ctx-branch--center">
              {isT3 ? (
                // T3: show parent T2 at top, then T3 siblings with current highlighted
                <>
                  {clusterT2 && <BranchCard post={clusterT2} tier="2" />}
                  <div className="ctx-leaves ctx-leaves--row">
                    {clusterT3s.length > 0
                      ? clusterT3s.map((sib, i) => (
                          <LeafCard
                            key={i}
                            post={sib}
                            isCurrent={sib.slug?.current === currentSlug}
                          />
                        ))
                      : <LeafCard
                          post={{ title: currentTitle, slug: { current: currentSlug } }}
                          isCurrent
                        />
                    }
                    {/* Add current if not already in clusterT3s (e.g. not yet published siblings) */}
                    {clusterT3s.length > 0 &&
                     !clusterT3s.find(s => s.slug?.current === currentSlug) && (
                      <LeafCard
                        post={{ title: currentTitle, slug: { current: currentSlug } }}
                        isCurrent
                      />
                    )}
                  </div>
                </>
              ) : (
                // T2: show current at top, then T3 children below
                <>
                  <CurrentCard title={currentTitle} tier={currentTier} />
                  {clusterT3s.length > 0 && (
                    <div className="ctx-leaves ctx-leaves--row">
                      {clusterT3s.map((child, i) => (
                        <LeafCard key={i} post={child} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* RIGHT branch */}
            <div className="ctx-branch ctx-branch--side">
              {branchRight && (
                <>
                  <BranchCard post={branchRight} tier="2" />
                  <div className="ctx-leaves">
                    {branchRight.firstChild && (
                      <LeafCard post={branchRight.firstChild} />
                    )}
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  )
}
