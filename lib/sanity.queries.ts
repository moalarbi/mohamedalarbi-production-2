import { groq } from 'next-sanity'

// ====================
// Site Settings
// ====================
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    siteDescription,
    logo,
    defaultOgImage,
    socialLinks,
    contactEmail,
    contactPhone,
    footerLinks
  }
`

// ====================
// Homepage
// ====================
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    heroTitle,
    heroDescription,
    primaryCTA,
    primaryCTALink,
    secondaryCTA,
    secondaryCTALink,
    "featuredArticles": featuredArticles[]-> {
      _id,
      title,
      slug,
      excerpt,
      coverImage,
      "category": category->title,
      publishedAt,
      "readTime": round(length(pt::text(body)) / 200)
    },
    "featuredGuides": featuredGuides[]-> {
      _id,
      title,
      slug,
      excerpt,
      coverImage
    },
    "featuredCourses": featuredCourses[]-> {
      _id,
      title,
      slug,
      description,
      coverImage,
      lessonsCount,
      level
    },
    "featuredTools": featuredTools[]-> {
      _id,
      title,
      slug,
      description,
      icon,
      toolType
    },
    "featuredProjects": featuredProjects[]-> {
      _id,
      title,
      slug,
      description,
      coverImage,
      platform
    },
    "featuredServices": featuredServices[]-> {
      _id,
      title,
      slug,
      shortDescription,
      features
    }
  }
`

// ====================
// Blog Posts
// ====================
export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    "category": category->title,
    "categorySlug": category->slug,
    "author": author->name,
    publishedAt,
    "readTime": round(length(pt::text(body)) / 200),
    featured
  }
`

export const featuredBlogPostsQuery = groq`
  *[_type == "blogPost" && featured == true] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    "category": category->title,
    publishedAt,
    "readTime": round(length(pt::text(body)) / 200)
  }
`

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    body,
    "category": category->title,
    "categorySlug": category->slug,
    "author": author->{
      name,
      image,
      bio
    },
    faq,
    metaTitle,
    metaDescription,
    ogImage,
    publishedAt,
    "readTime": round(length(pt::text(body)) / 200)
  }
`

// ====================
// Guides
// ====================
export const allGuidesQuery = groq`
  *[_type == "guide"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    featured
  }
`

export const featuredGuidesQuery = groq`
  *[_type == "guide" && featured == true] | order(_createdAt desc)[0...4] {
    _id,
    title,
    slug,
    excerpt,
    coverImage
  }
`

export const guideBySlugQuery = groq`
  *[_type == "guide" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    body,
    faq,
    metaTitle,
    metaDescription,
    ogImage
  }
`

// ====================
// Courses
// ====================
export const allCoursesQuery = groq`
  *[_type == "course"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    description,
    coverImage,
    lessonsCount,
    level,
    featured
  }
`

export const featuredCoursesQuery = groq`
  *[_type == "course" && featured == true] | order(_createdAt desc)[0...3] {
    _id,
    title,
    slug,
    description,
    coverImage,
    lessonsCount,
    level
  }
`

export const courseBySlugQuery = groq`
  *[_type == "course" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    coverImage,
    youtubePlaylistUrl,
    lessonsCount,
    level,
    "relatedGuides": relatedGuides[]-> {
      _id,
      title,
      slug
    },
    metaTitle,
    metaDescription,
    ogImage
  }
`

// ====================
// Tools
// ====================
export const allToolsQuery = groq`
  *[_type == "tool"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    description,
    icon,
    toolType,
    featured
  }
`

export const featuredToolsQuery = groq`
  *[_type == "tool" && featured == true] | order(_createdAt desc)[0...6] {
    _id,
    title,
    slug,
    description,
    icon,
    toolType
  }
`

export const toolBySlugQuery = groq`
  *[_type == "tool" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    icon,
    body,
    toolType,
    externalUrl,
    metaTitle,
    metaDescription,
    ogImage
  }
`

// ====================
// Services
// ====================
export const allServicesQuery = groq`
  *[_type == "service"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    shortDescription,
    features,
    featured
  }
`

export const featuredServicesQuery = groq`
  *[_type == "service" && featured == true] | order(_createdAt desc)[0...4] {
    _id,
    title,
    slug,
    shortDescription,
    features
  }
`

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    features,
    results,
    ctaText,
    ctaLink,
    metaTitle,
    metaDescription,
    ogImage
  }
`

// ====================
// Projects
// ====================
export const allProjectsQuery = groq`
  *[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    description,
    coverImage,
    platform,
    isActive,
    featured
  }
`

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(_createdAt desc)[0...4] {
    _id,
    title,
    slug,
    description,
    coverImage,
    platform
  }
`

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    coverImage,
    gallery,
    platform,
    challenge,
    solution,
    result,
    projectUrl,
    isActive,
    metaTitle,
    metaDescription,
    ogImage
  }
`

// ====================
// Categories
// ====================
export const allCategoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }
`

// ====================
// Authors
// ====================
export const allAuthorsQuery = groq`
  *[_type == "author"] | order(name asc) {
    _id,
    name,
    slug,
    image,
    bio
  }
`
