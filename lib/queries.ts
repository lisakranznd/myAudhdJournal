export const ALL_POSTS_QUERY = `
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    tier,
    metaDescription,
    "featuredImageUrl": featuredImage.asset->url,
    "featuredImageAlt": featuredImage.alt,
    "categoryTitle": category->title,
    "authorName": author->name,
  }
`

export const POST_BY_SLUG_QUERY = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    publishedAt,
    tier,
    focusKeyword,
    metaTitle,
    metaDescription,
    summary,
    clinicalReferences,
    "featuredImageUrl": featuredImage.asset->url,
    "featuredImageAlt": featuredImage.alt,
    "categoryTitle": category->title,
    "authorName": author->name,
    "authorCredentials": author->credentials,
    body[]{
      ...,
      _type == "navigationCard" => {
        ...,
        "linkedPost": *[_type == "post" && slug.current == ^.slug][0]{
          title,
          tier,
          metaDescription
        }
      }
    },
    parentPost->{ title, slug },
    relatedPosts[]->{ title, slug, metaDescription, "featuredImageUrl": featuredImage.asset->url },
    childPosts[]->{ title, slug, metaDescription, "featuredImageUrl": featuredImage.asset->url },
    topicCluster,
    "ctxT1": *[_type == "post" && tier == 1 && defined(slug.current)][0]{
      title, slug
    },
    "ctxClusterPosts": *[
      _type == "post" &&
      topicCluster == ^.topicCluster &&
      _id != ^._id &&
      defined(slug.current)
    ] | order(tier asc) { title, slug, tier },
    "ctxT2Branches": *[
      _type == "post" &&
      tier == 2 &&
      topicCluster != ^.topicCluster &&
      defined(slug.current)
    ][0..1]{
      title, slug, tier, topicCluster,
      "firstChild": *[
        _type == "post" &&
        tier == 3 &&
        topicCluster == ^.topicCluster &&
        defined(slug.current)
      ][0]{ title, slug, tier }
    },
  }
`
export const SITE_TREE_QUERY = `
  *[_type == "post" && defined(slug.current) && defined(topicCluster)]
  | order(tier asc, publishedAt asc) {
    _id,
    title,
    slug,
    tier,
    topicCluster,
    metaDescription,
  }
`

export const ALL_SLUGS_QUERY = `
  *[_type == "post" && defined(slug.current)] { "slug": slug.current }
`