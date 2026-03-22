import imageUrlBuilder from '@sanity/image-url'
import { client } from './sanity.client'

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Helper to get optimized image URL
export function getImageUrl(source: any, width?: number, height?: number) {
  if (!source) return ''
  
  let imageBuilder = builder.image(source)
  
  if (width) {
    imageBuilder = imageBuilder.width(width)
  }
  
  if (height) {
    imageBuilder = imageBuilder.height(height)
  }
  
  return imageBuilder.url()
}

// Helper for responsive images
export function getResponsiveImageUrl(source: any, sizes: { sm?: number; md?: number; lg?: number }) {
  if (!source) return { sm: '', md: '', lg: '' }
  
  return {
    sm: sizes.sm ? builder.image(source).width(sizes.sm).url() : '',
    md: sizes.md ? builder.image(source).width(sizes.md).url() : '',
    lg: sizes.lg ? builder.image(source).width(sizes.lg).url() : '',
  }
}
