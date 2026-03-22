'use client'

import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity.image'

interface Article {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  coverImage?: any
  category?: string
  publishedAt?: string
  readTime?: number
}

interface ArticlesSectionCMSProps {
  articles?: Article[]
}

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

export function ArticlesSectionCMS({ articles = [] }: ArticlesSectionCMSProps) {
  // Fallback articles if CMS data is empty
  const fallbackArticles: Article[] = [
    {
      _id: '1',
      title: 'أفضل 10 منتجات للبيع في السعودية 2024',
      excerpt: 'اكتشف أكثر المنتجات طلباً في السوق السعودي وكيفية اختيار المنتج المناسب لمتجرك.',
      slug: { current: 'top-10-products-saudi-2024' },
      category: 'أفكار مشاريع',
      publishedAt: new Date().toISOString(),
      readTime: 8,
    },
    {
      _id: '2',
      title: 'كيف تكتب وصف منتج يبيع',
      excerpt: 'تعلم أسرار كتابة أوصاف منتجات جذابة تزيد من معدلات التحويل والمبيعات.',
      slug: { current: 'product-description-writing' },
      category: 'تسويق المتاجر',
      publishedAt: new Date().toISOString(),
      readTime: 6,
    },
    {
      _id: '3',
      title: 'دليل SEO للمتاجر الإلكترونية',
      excerpt: 'كيفية تحسين ظهور متجرك في نتائج البحث وجذب زوار مجانيين.',
      slug: { current: 'ecommerce-seo-guide' },
      category: 'نمو المتاجر',
      publishedAt: new Date().toISOString(),
      readTime: 10,
    },
  ]

  const displayArticles = articles.length > 0 ? articles : fallbackArticles

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Badge variant="secondary" className="mb-3 rounded-full">
              <FileText className="h-3.5 w-3.5 ml-1" />
              المدونة
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              أحدث المقالات
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              نصائح واستراتيجيات عملية لنجاح متجرك الإلكتروني
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 rounded-12 gap-2 self-start sm:self-auto">
            <Link href="/blog/">
              عرض جميع المقالات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayArticles.map((article) => (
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
  )
}
