'use client'

import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const articles = [
  {
    title: 'أفضل 10 منتجات للبيع في السعودية 2024',
    excerpt: 'اكتشف أكثر المنتجات طلباً في السوق السعودي وكيفية اختيار المنتج المناسب لمتجرك.',
    category: 'أفكار مشاريع',
    date: '15 مارس 2024',
    readTime: '8 دقائق',
    slug: 'top-10-products-saudi-2024',
  },
  {
    title: 'كيف تكتب وصف منتج يبيع',
    excerpt: 'تعلم أسرار كتابة أوصاف منتجات جذابة تزيد من معدلات التحويل والمبيعات.',
    category: 'تسويق المتاجر',
    date: '12 مارس 2024',
    readTime: '6 دقائق',
    slug: 'product-description-writing',
  },
  {
    title: 'دليل SEO للمتاجر الإلكترونية',
    excerpt: 'كيفية تحسين ظهور متجرك في نتائج البحث وجذب زوار مجانيين.',
    category: 'نمو المتاجر',
    date: '10 مارس 2024',
    readTime: '10 دقائق',
    slug: 'ecommerce-seo-guide',
  },
]

export function ArticlesSection() {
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
          {articles.map((article, index) => (
            <Card key={index} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <Link href={`/blog/${article.slug}/`}>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-4 rounded-full text-xs">
                    {article.category}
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
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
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
