'use client'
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
  const t1Posts = posts.filter(p => String(p.tier) === '1')
  const t2Posts = posts.filter(p => String(p.tier) === '2')
  const t3Posts = posts.filter(p => String(p.tier) === '3')

  return (
    <div className="stm-wrap">
      <h2 className="stm-heading">Explore All Topics</h2>
      <p className="stm-sub">Click any article to read it. Hover to see what it covers.</p>

      <div className="stm-tree">

        {t1Posts.map(post => (
          <div key={post._id} className="stm-t1-row">
            <Link
              href={`/blog/${post.slug?.current}`}
              className="stm-t1-node"
              data-desc={post.metaDescription || ''}
            >
              <span className="stm-badge stm-badge--1">Foundations</span>
              <span className="stm-node-title">{post.title}</span>
            </Link>
          </div>
        ))}

        <div className="stm-branches">
          {t2Posts.map((t2, i) => {
            const children = t3Posts.filter(t3 => t3.topicCluster === t2.topicCluster)
            const isLast = i === t2Posts.length - 1
            return (
              <div key={t2._id} className={`stm-row${isLast ? ' stm-row--last' : ''}`}>

                <Link
                  href={`/blog/${t2.slug?.current}`}
                  className="stm-t2-node"
                  data-desc={t2.metaDescription || ''}
                >
                  <span className="stm-badge stm-badge--2">Deep Dive</span>
                  <span className="stm-node-title">{t2.title}</span>
                </Link>

                <div className="stm-leaves">
                  {children.length > 0
                    ? children.map(t3 => (
                        <Link
                          key={t3._id}
                          href={`/blog/${t3.slug?.current}`}
                          className="stm-t3-node"
                          data-desc={t3.metaDescription || ''}
                        >
                          <span className="stm-badge stm-badge--3">Action Guide</span>
                          <span className="stm-node-title">{t3.title}</span>
                        </Link>
                      ))
                    : (
                        <div className="stm-t3-node stm-t3-node--pending">
                          <span className="stm-pending">More guides coming soon</span>
                        </div>
                      )
                  }
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}