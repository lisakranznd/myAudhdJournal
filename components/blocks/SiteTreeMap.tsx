'use client'
import { useState } from 'react'
import Link from 'next/link'

interface TreePost {
  _id: string
  title: string
  slug: { current: string }
  tier?: number | string
  topicCluster?: string
  metaDescription?: string
}

interface Props {
  posts: TreePost[]
}

export default function SiteTreeMap({ posts }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const t1Posts = posts.filter(p => String(p.tier) === '1')
  const t2Posts = posts.filter(p => String(p.tier) === '2')
  const t3Posts = posts.filter(p => String(p.tier) === '3')

  const hoveredPost = posts.find(p => p._id === hoveredId)

  return (
    <div className="stm-wrap">
      <h2 className="stm-heading">Explore All Topics</h2>
      <p className="stm-sub">Click any article to read it. Hover to see what it covers.</p>

      {/* Hover description panel */}
      <div className={`stm-desc-panel${hoveredPost ? ' stm-desc-panel--visible' : ''}`}>
        {hoveredPost && (
          <>
            <span className="stm-desc-title">{hoveredPost.title}</span>
            {hoveredPost.metaDescription && (
              <span className="stm-desc-text">{hoveredPost.metaDescription}</span>
            )}
          </>
        )}
      </div>

      <div className="stm-tree">

        {/* T1 — full width foundations pillar */}
        {t1Posts.map(post => (
          <div key={post._id} className="stm-t1-row">
            <Link
              href={`/blog/${post.slug?.current}`}
              className="stm-t1-node"
              onMouseEnter={() => setHoveredId(post._id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <span className="stm-badge stm-badge--1">Foundations</span>
              <span className="stm-node-title">{post.title}</span>
            </Link>
          </div>
        ))}

        {/* T2 + T3 rows */}
        <div className="stm-branches">
          {t2Posts.map((t2, i) => {
            const children = t3Posts.filter(t3 => t3.topicCluster === t2.topicCluster)
            const isLast = i === t2Posts.length - 1
            return (
              <div key={t2._id} className={`stm-row${isLast ? ' stm-row--last' : ''}`}>

                {/* T2 node */}
                <Link
                  href={`/blog/${t2.slug?.current}`}
                  className="stm-t2-node"
                  onMouseEnter={() => setHoveredId(t2._id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span className="stm-badge stm-badge--2">Deep Dive</span>
                  <span className="stm-node-title">{t2.title}</span>
                </Link>

                {/* T3 leaves */}
                {children.length > 0 && (
                  <div className="stm-leaves">
                    {children.map(t3 => (
                      <Link
                        key={t3._id}
                        href={`/blog/${t3.slug?.current}`}
                        className="stm-t3-node"
                        onMouseEnter={() => setHoveredId(t3._id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <span className="stm-badge stm-badge--3">Action Guide</span>
                        <span className="stm-node-title">{t3.title}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {children.length === 0 && (
                  <div className="stm-leaves">
                    <div className="stm-t3-node stm-t3-node--pending">
                      <span className="stm-pending">More guides coming soon</span>
                    </div>
                  </div>
                )}

              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}
