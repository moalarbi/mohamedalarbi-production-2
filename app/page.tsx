import type { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroSectionCMS } from '@/components/sections/HeroSectionCMS'
import { AuthoritySection } from '@/components/sections/AuthoritySection'
import { GuidesSectionCMS } from '@/components/sections/GuidesSectionCMS'
import { ArticlesSectionCMS } from '@/components/sections/ArticlesSectionCMS'
import { ToolsSection } from '@/components/sections/ToolsSection'
import { CoursesSection } from '@/components/sections/CoursesSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { CTASection } from '@/components/sections/CTASection'
import { getHomepageData, getFeaturedArticles, getFeaturedGuides } from '@/lib/sanity.fetch'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
  },
}

export default async function HomePage() {
  // Fetch data from Sanity CMS
  let homepageData = null
  let featuredArticles = []
  let featuredGuides = []

  try {
    homepageData = await getHomepageData()
    featuredArticles = await getFeaturedArticles()
    featuredGuides = await getFeaturedGuides()
  } catch (error) {
    console.error('Error fetching CMS data:', error)
    // Continue with fallback data
  }

  return (
    <>
      <Header />
      <main>
        <HeroSectionCMS
          heroTitle={homepageData?.heroTitle}
          heroDescription={homepageData?.heroDescription}
          primaryCTA={homepageData?.primaryCTA}
          primaryCTALink={homepageData?.primaryCTALink}
          secondaryCTA={homepageData?.secondaryCTA}
          secondaryCTALink={homepageData?.secondaryCTALink}
        />
        <AuthoritySection />
        <GuidesSectionCMS guides={featuredGuides} />
        <ArticlesSectionCMS articles={featuredArticles} />
        <ToolsSection />
        <CoursesSection />
        <ServicesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
