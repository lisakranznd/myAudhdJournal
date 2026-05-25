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
  return (
    <div className="ctx-current-wrap">
      <div className="ctx-current-inner">
        <TierBadge tier={tier} />
        <span className="ctx-card-title">{title}</span>
        <span className="ctx-here">You are here</span>
      </div>
    </div>
  )
}

function LeafCard({ post, isCurrent, tier }: {
  post: Post
  isCurrent?: boolean
  tier?: number | string
}) {
  if (isCurrent) {
    return (
      <div className="ctx-current-wrap ctx-current-wrap--leaf">
        <div className="ctx-current-inner">
          <TierBadge tier={tier || '3'} />
          <span className="ctx-leaf-title">{post.title}</span>
          <span className="ctx-here">You are here</span>
        </div>
      </div>
    )
  }
  return (
    <Link href={`/blog/${post.slug?.current}`} className="ctx-leaf ctx-leaf--link">
      <TierBadge tier={tier || '3'} />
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

  const clusterT2 = ctxClusterPosts.find(p => String(p.tier) === '2')
  const clusterT3s = ctxClusterPosts.filter(p => String(p.tier) === '3')

  const branchLeft  = ctxT2Branches[0]
  const branchRight = ctxT2Branches[1]

  const showDiagram = ctxT1 || branchLeft || branchRight
  if (!showDiagram) return null

  return (
    <div className="ctx-wrap">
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
          <div className={`ctx-branch ctx-branch--side${branchLeft ? ' ctx-branch--filled' : ''}`}>
            {branchLeft && (
              <>
                <BranchCard post={branchLeft} tier="2" />
                {branchLeft.firstChild && (
                  <div className="ctx-leaves ctx-leaves--filled">
                    <LeafCard post={branchLeft.firstChild} tier="3" />
                  </div>
                )}
              </>
            )}
          </div>

          {/* CENTER branch */}
          <div className="ctx-branch ctx-branch--center ctx-branch--filled">
            {isT3 ? (
              <>
                {clusterT2 && <BranchCard post={clusterT2} tier="2" />}
                <div className="ctx-leaves ctx-leaves--row ctx-leaves--filled">
                  {clusterT3s.length > 0
                    ? clusterT3s.map((sib, i) => (
                        <LeafCard
                          key={i}
                          post={sib}
                          tier="3"
                          isCurrent={sib.slug?.current === currentSlug}
                        />
                      ))
                    : <LeafCard
                        post={{ title: currentTitle, slug: { current: currentSlug } }}
                        tier="3"
                        isCurrent
                      />
                  }
                  {clusterT3s.length > 0 &&
                   !clusterT3s.find(s => s.slug?.current === currentSlug) && (
                    <LeafCard
                      post={{ title: currentTitle, slug: { current: currentSlug } }}
                      tier="3"
                      isCurrent
                    />
                  )}
                </div>
              </>
            ) : (
              <>
                <CurrentCard title={currentTitle} tier={currentTier} />
                {clusterT3s.length > 0 && (
                  <div className="ctx-leaves ctx-leaves--row ctx-leaves--filled">
                    {clusterT3s.map((child, i) => (
                      <LeafCard key={i} post={child} tier="3" />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* RIGHT branch */}
          <div className={`ctx-branch ctx-branch--side${branchRight ? ' ctx-branch--filled' : ''}`}>
            {branchRight && (
              <>
                <BranchCard post={branchRight} tier="2" />
                {branchRight.firstChild && (
                  <div className="ctx-leaves ctx-leaves--filled">
                    <LeafCard post={branchRight.firstChild} tier="3" />
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}