import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  Calendar, 
  Clock, 
  TrendingUp,
  ShoppingCart,
  Megaphone,
  Lightbulb,
  BarChart3,
  Store
} from 'lucide-react'
import { getAllBlogPosts, getAllCategories } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'المدونة',
  description: 'أحدث المقالات والنصائح في مجال التجارة الإلكترونية، التسويق الرقمي، ونمو المتاجر.',
  alternates: {
    canonical: '/blog/',
  },
}

const categories = [
  { name: 'الكل', slug: 'all', icon: TrendingUp },
  { name: 'التجارة الإلكترونية', slug: 'ecommerce', icon: ShoppingCart },
  { name: 'منصة سلة', slug: 'salla', icon: Store },
  { name: 'تسويق المتاجر', slug: 'marketing', icon: Megaphone },
  { name: 'نمو المتاجر', slug: 'growth', icon: TrendingUp },
  { name: 'أفكار مشاريع', slug: 'ideas', icon: Lightbulb },
  { name: 'تحليل المتاجر', slug: 'analysis', icon: BarChart3 },
]

// Helper to format date in Arabic
function formatDate(dateString?: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPage() {
  // Fetch data from Sanity
  let articles = []
  let cmsCategories = []

  try {
    articles = await getAllBlogPosts()
    cmsCategories = await getAllCategories()
  } catch (error) {
    console.error('Error fetching blog data:', error)
  }

  // Fallback articles if CMS data is empty
  const fallbackArticles = [
    {
      _id: '1',
      title: 'أفضل 10 منتجات للبيع في السعودية 2024',
      excerpt: 'اكتشف أكثر المنتجات طلباً في السوق السعودي وكيفية اختيار المنتج المناسب لمتجرك.',
      category: 'أفكار مشاريع',
      categorySlug: { current: 'ideas' },
      publishedAt: new Date().toISOString(),
      readTime: 8,
      slug: { current: 'top-10-products-saudi-2024' },
      featured: true,
    },
    {
      _id: '2',
      title: 'كيف تكتب وصف منتج يبيع',
      excerpt: 'تعلم أسرار كتابة أوصاف منتجات جذابة تزيد من معدلات التحويل والمبيعات.',
      category: 'تسويق المتاجر',
      categorySlug: { current: 'marketing' },
      publishedAt: new Date().toISOString(),
      readTime: 6,
      slug: { current: 'product-description-writing' },
      featured: false,
    },
    {
      _id: '3',
      title: 'دليل SEO للمتاجر الإلكترونية',
      excerpt: 'كيفية تحسين ظهور متجرك في نتائج البحث وجذب زوار مجانيين.',
      category: 'نمو المتاجر',
      categorySlug: { current: 'growth' },
      publishedAt: new Date().toISOString(),
      readTime: 10,
      slug: { current: 'ecommerce-seo-guide' },
      featured: false,
    },
  ]

  const displayArticles = articles.length > 0 ? articles : fallbackArticles
  const featuredArticle = displayArticles.find((a: any) => a.featured) || displayArticles[0]
  const otherArticles = displayArticles.filter((a: any) => a._id !== featuredArticle._id)

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                المدونة
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                أحدث المقالات والنصائح في مجال التجارة الإلكترونية والتسويق الرقمي
              </p>
              
              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="ابحث في المقالات..." 
                  className="pr-10 h-12 rounded-12"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 border-b">
          <div className="container">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <Button
                  key={cat.slug}
                  variant={cat.slug === 'all' ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full gap-2"
                >
                  <cat.icon className="h-4 w-4" />
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredArticle && (
          <section className="py-12">
            <div className="container">
              <Card className="border-0 shadow-soft overflow-hidden">
                <Link href={`/blog/${featuredArticle.slug.current}/`}>
                  <div className="grid lg:grid-cols-2">
                    <div className="bg-gradient-to-br from-primary to-green-800 p-8 lg:p-12 flex items-center">
                      <div className="text-white">
                        <Badge className="mb-4 bg-white/20 text-white border-0">
                          مقال مميز
                        </Badge>
                        <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                          {featuredArticle.title}
                        </h2>
                        <p className="text-white/80 mb-6">
                          {featuredArticle.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-white/70">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(featuredArticle.publishedAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {featuredArticle.readTime || 5} دقائق
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-muted/30 p-8 lg:p-12 flex items-center justify-center">
                      <div className="text-center">
                        <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <TrendingUp className="h-16 w-16 text-primary" />
                        </div>
                        <p className="text-muted-foreground">اكتشف المنتجات الأكثر مبيعاً</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            </div>
          </section>
        )}

        {/* Articles Grid */}
        <section className="py-12">
          <div className="container">
            <h2 className="text-xl font-bold mb-6">أحدث المقالات</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherArticles.map((article: any) => (
                <Card key={article._id} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <Link href={`/blog/${article.slug.current}/`}>
                    {article.coverImage && (
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={urlFor(article.coverImage).width(600).height(300).url()}
                          alt={article.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-4 rounded-full text-xs">
                        {article.category || 'عام'}
                      </Badge>
                      <h3 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(article.publishedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime || 5} دقائق
                        </span>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
