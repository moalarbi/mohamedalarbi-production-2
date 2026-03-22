# Sanity CMS Integration Guide

This document describes the Sanity CMS integration for the Mohamed Alarbi Ecommerce Authority platform.

## Overview

The project now includes a full Sanity CMS integration that allows content management through an admin panel at `/admin`.

## Features

- **Sanity Studio** embedded at `/admin`
- **10 Content Types**: siteSettings, homepage, blogPost, guide, course, tool, service, project, author, category
- **CMS-Driven Pages**: Homepage, Blog, Guides, Courses, Tools, Services, Projects
- **SEO Fields**: metaTitle, metaDescription, ogImage for all content types
- **Arabic-Friendly**: RTL support and Arabic labels in the CMS
- **Image Pipeline**: Sanity's image optimization with responsive images

## File Structure

```
app/
├── admin/[[...index]]/page.tsx    # Sanity Studio route
├── blog/
│   ├── page.tsx                   # Blog listing (CMS-driven)
│   └── [slug]/page.tsx            # Blog post detail (CMS-driven)
├── ...
├── components/
│   ├── sections/
│   │   ├── HeroSectionCMS.tsx     # CMS-connected hero
│   │   ├── ArticlesSectionCMS.tsx # CMS-connected articles
│   │   ├── GuidesSectionCMS.tsx   # CMS-connected guides
│   │   └── ...
├── lib/
│   ├── sanity.client.ts           # Sanity client configuration
│   ├── sanity.image.ts            # Image URL builder
│   ├── sanity.queries.ts          # GROQ queries
│   └── sanity.fetch.ts            # Data fetching helpers
└── sanity/
    ├── schemaTypes/
    │   ├── index.ts               # Schema exports
    │   ├── siteSettings.ts        # Site settings schema
    │   ├── homepage.ts            # Homepage schema
    │   ├── blogPost.ts            # Blog post schema
    │   ├── guide.ts               # Guide schema
    │   ├── course.ts              # Course schema
    │   ├── tool.ts                # Tool schema
    │   ├── service.ts             # Service schema
    │   ├── project.ts             # Project schema
    │   ├── author.ts              # Author schema
    │   └── category.ts            # Category schema
    ├── config.ts                  # Sanity config
    └── cli.ts                     # Sanity CLI config
```

## Content Types

### 1. Site Settings
Global site configuration:
- siteName, siteDescription
- logo, defaultOgImage
- socialLinks (youtube, twitter, instagram, linkedin)
- contactEmail, contactPhone
- footerLinks

### 2. Homepage
Homepage content:
- heroTitle, heroDescription
- primaryCTA, primaryCTALink
- secondaryCTA, secondaryCTALink
- featuredArticles, featuredGuides, featuredCourses
- featuredTools, featuredProjects, featuredServices

### 3. Blog Post
Blog articles:
- title, slug, excerpt, coverImage
- body (Portable Text)
- category, author
- faq (array of Q&A)
- metaTitle, metaDescription, ogImage
- publishedAt, featured

### 4. Guide
Comprehensive guides:
- title, slug, excerpt, coverImage
- body (Portable Text)
- faq
- metaTitle, metaDescription, ogImage
- featured

### 5. Course
YouTube courses:
- title, slug, description, coverImage
- youtubePlaylistUrl, lessonsCount
- level (beginner/intermediate/advanced)
- relatedGuides
- metaTitle, metaDescription, ogImage
- featured

### 6. Tool
Free tools and templates:
- title, slug, description, icon
- body (Portable Text)
- toolType (generator/template/checklist/framework)
- externalUrl
- metaTitle, metaDescription, ogImage
- featured

### 7. Service
Consulting services:
- title, slug, shortDescription, fullDescription
- features, results
- ctaText, ctaLink
- metaTitle, metaDescription, ogImage
- featured

### 8. Project
Portfolio projects:
- title, slug, description, coverImage
- gallery (array of images)
- platform (salla/shopify/woocommerce/etc.)
- challenge, solution, result (Portable Text)
- projectUrl, isActive
- metaTitle, metaDescription, ogImage
- featured

### 9. Author
Content authors:
- name, slug, image, bio

### 10. Category
Content categories:
- title, slug, description

## Environment Variables

Create a `.env.local` file with:

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-03-01
SANITY_API_TOKEN=your_api_token

# Site URL
NEXT_PUBLIC_SITE_URL=https://mohamedalarbi.com
```

## Setup Instructions

### 1. Create Sanity Project

1. Go to [Sanity.io](https://www.sanity.io/) and create an account
2. Create a new project
3. Note your Project ID
4. Create an API token with read/write permissions

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Sanity credentials
```

### 4. Run Development Server

```bash
npm run dev
```

### 5. Access Sanity Studio

Navigate to `http://localhost:3000/admin` to access the CMS.

## Data Fetching

### Server Components

```typescript
import { getHomepageData, getFeaturedArticles } from '@/lib/sanity.fetch'

export default async function Page() {
  const homepage = await getHomepageData()
  const articles = await getFeaturedArticles()
  
  return (
    <HeroSectionCMS 
      heroTitle={homepage?.heroTitle}
      heroDescription={homepage?.heroDescription}
    />
  )
}
```

### Available Fetch Functions

- `getSiteSettings()`
- `getHomepageData()`
- `getAllBlogPosts()`, `getFeaturedBlogPosts()`, `getBlogPostBySlug(slug)`
- `getAllGuides()`, `getFeaturedGuides()`, `getGuideBySlug(slug)`
- `getAllCourses()`, `getFeaturedCourses()`, `getCourseBySlug(slug)`
- `getAllTools()`, `getFeaturedTools()`, `getToolBySlug(slug)`
- `getAllServices()`, `getFeaturedServices()`, `getServiceBySlug(slug)`
- `getAllProjects()`, `getFeaturedProjects()`, `getProjectBySlug(slug)`
- `getAllCategories()`, `getAllAuthors()`

## Image Handling

### URL Builder

```typescript
import { urlFor, getImageUrl } from '@/lib/sanity.image'

// Basic URL
const imageUrl = urlFor(image).url()

// With dimensions
const optimizedUrl = getImageUrl(image, 800, 600)

// In component
<Image 
  src={urlFor(image).width(800).height(600).url()}
  alt="Description"
  width={800}
  height={600}
/>
```

## SEO Integration

Each content type includes SEO fields:
- `metaTitle`: Page title for search engines
- `metaDescription`: Page description for search engines
- `ogImage`: Image for social sharing

### Dynamic Metadata

```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug)
  
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      images: post.ogImage ? [urlFor(post.ogImage).url()] : undefined,
    },
  }
}
```

## Structured Data

The project includes structured data components:
- `OrganizationSchema`: Site information
- `ArticleSchema`: Blog posts
- `FAQSchema`: FAQ sections
- `BreadcrumbSchema`: Navigation breadcrumbs
- `CourseSchema`: Course pages
- `WebSiteSchema`: Site search

## Deployment

### Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables on Vercel

```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxx
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-03-01
SANITY_API_TOKEN=xxx
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Sample Content

To add sample content, use the Sanity Studio:

1. Go to `/admin`
2. Create documents for each content type
3. Use Arabic placeholder content for testing

## Troubleshooting

### Common Issues

1. **Images not loading**: Check Sanity project ID and dataset
2. **Admin not accessible**: Ensure `next-sanity` is installed
3. **Build errors**: Verify all environment variables are set

### Debug Mode

```bash
# Enable Sanity debug mode
DEBUG=sanity* npm run dev
```

## Next Steps

1. Create your Sanity project
2. Add environment variables
3. Run `npm install`
4. Start the dev server
5. Access `/admin` and create content
6. Deploy to production
