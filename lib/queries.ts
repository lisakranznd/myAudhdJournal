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
    body,
    parentPost->{ title, slug },
    relatedPosts[]->{ title, slug, metaDescription, "featuredImageUrl": featuredImage.asset->url },
    childPosts[]->{ title, slug, metaDescription, "featuredImageUrl": featuredImage.asset->url },
  }
`

export const ALL_SLUGS_QUERY = `
  *[_type == "post" && defined(slug.current)] { "slug": slug.current }
`