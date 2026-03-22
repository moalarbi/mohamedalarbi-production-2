import { client } from './sanity.client'
import {
  siteSettingsQuery,
  homepageQuery,
  allBlogPostsQuery,
  featuredBlogPostsQuery,
  blogPostBySlugQuery,
  allGuidesQuery,
  featuredGuidesQuery,
  guideBySlugQuery,
  allCoursesQuery,
  featuredCoursesQuery,
  courseBySlugQuery,
  allToolsQuery,
  featuredToolsQuery,
  toolBySlugQuery,
  allServicesQuery,
  featuredServicesQuery,
  serviceBySlugQuery,
  allProjectsQuery,
  featuredProjectsQuery,
  projectBySlugQuery,
  allCategoriesQuery,
  allAuthorsQuery,
} from './sanity.queries'

// ====================
// Site Settings
// ====================
export async function getSiteSettings() {
  return client.fetch(siteSettingsQuery)
}

// ====================
// Homepage
// ====================
export async function getHomepageData() {
  return client.fetch(homepageQuery)
}

// ====================
// Blog Posts
// ====================
export async function getAllBlogPosts() {
  return client.fetch(allBlogPostsQuery)
}

export async function getFeaturedBlogPosts() {
  return client.fetch(featuredBlogPostsQuery)
}

export async function getBlogPostBySlug(slug: string) {
  return client.fetch(blogPostBySlugQuery, { slug })
}

// ====================
// Guides
// ====================
export async function getAllGuides() {
  return client.fetch(allGuidesQuery)
}

export async function getFeaturedGuides() {
  return client.fetch(featuredGuidesQuery)
}

export async function getGuideBySlug(slug: string) {
  return client.fetch(guideBySlugQuery, { slug })
}

// ====================
// Courses
// ====================
export async function getAllCourses() {
  return client.fetch(allCoursesQuery)
}

export async function getFeaturedCourses() {
  return client.fetch(featuredCoursesQuery)
}

export async function getCourseBySlug(slug: string) {
  return client.fetch(courseBySlugQuery, { slug })
}

// ====================
// Tools
// ====================
export async function getAllTools() {
  return client.fetch(allToolsQuery)
}

export async function getFeaturedTools() {
  return client.fetch(featuredToolsQuery)
}

export async function getToolBySlug(slug: string) {
  return client.fetch(toolBySlugQuery, { slug })
}

// ====================
// Services
// ====================
export async function getAllServices() {
  return client.fetch(allServicesQuery)
}

export async function getFeaturedServices() {
  return client.fetch(featuredServicesQuery)
}

export async function getServiceBySlug(slug: string) {
  return client.fetch(serviceBySlugQuery, { slug })
}

// ====================
// Projects
// ====================
export async function getAllProjects() {
  return client.fetch(allProjectsQuery)
}

export async function getFeaturedProjects() {
  return client.fetch(featuredProjectsQuery)
}

export async function getProjectBySlug(slug: string) {
  return client.fetch(projectBySlugQuery, { slug })
}

// ====================
// Categories
// ====================
export async function getAllCategories() {
  return client.fetch(allCategoriesQuery)
}

// ====================
// Authors
// ====================
export async function getAllAuthors() {
  return client.fetch(allAuthorsQuery)
}
