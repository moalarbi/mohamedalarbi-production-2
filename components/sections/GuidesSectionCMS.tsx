'use client'

import Link from 'next/link'
import { ArrowLeft, BookOpen, Clock, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity.image'

interface Guide {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  coverImage?: any
  featured?: boolean
}

interface GuidesSectionCMSProps {
  guides?: Guide[]
}

// Fallback guides if CMS data is empty
const fallbackGuides: Guide[] = [
  {
    _id: '1',
    title: 'دليل التجارة الإلكترونية في السعودية 2024',
    excerpt: 'كل ما تحتاج معرفته لبدء متجرك الإلكتروني في السعودية بشكل قانوني وناجح.',
    slug: { current: 'ecommerce-in-saudi-arabia' },
    featured: true,
  },
  {
    _id: '2',
    title: 'كيف تبدأ التجارة الإلكترونية من الصفر',
    excerpt: 'دليل خطوة بخطوة لبدء رحلتك في عالم التجارة الإلكترونية حتى أول مبيعاتك.',
    slug: { current: 'how-to-start-ecommerce' },
    featured: false,
  },
  {
    _id: '3',
    title: 'دليل منصة سلة الشامل',
    excerpt: 'تعلم كيفية استخدام منصة سلة لبناء متجر احترافي بكل سهولة.',
    slug: { current: 'salla-guide' },
    featured: false,
  },
  {
    _id: '4',
    title: 'استراتيجيات تسويق المتاجر الإلكترونية',
    excerpt: 'أفضل استراتيجيات التسويق لزيادة المبيعات والوصول لعملاء جدد.',
    slug: { current: 'ecommerce-marketing-guide' },
    featured: false,
  },
]

export function GuidesSectionCMS({ guides = [] }: GuidesSectionCMSProps) {
  const displayGuides = guides.length > 0 ? guides : fallbackGuides

  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Badge variant="secondary" className="mb-3 rounded-full">
              <BookOpen className="h-3.5 w-3.5 ml-1" />
              أدلة شاملة
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              أدلة التجارة الإلكترونية
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              محتوى معمق يغطي جميع جوانب التجارة الإلكترونية من البداية حتى الاحتراف
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 rounded-12 gap-2 self-start sm:self-auto">
            <Link href="/guides/">
              عرض جميع الأدلة
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayGuides.map((guide, index) => (
            <Card 
              key={guide._id} 
              className={`group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 overflow-hidden ${
                guide.featured ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <Link href={`/guides/${guide.slug.current}/`}>
                {guide.coverImage && (
                  <div className={`relative w-full overflow-hidden ${
                    guide.featured ? 'h-48' : 'h-32'
                  }`}>
                    <Image
                      src={urlFor(guide.coverImage).width(guide.featured ? 800 : 400).height(guide.featured ? 300 : 200).url()}
                      alt={guide.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <CardHeader className={`${guide.featured ? 'p-8' : 'p-5'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="rounded-full text-xs">
                      دليل شامل
                    </Badge>
                    {guide.featured && (
                      <Badge className="rounded-full bg-primary text-primary-foreground text-xs gap-1">
                        <Star className="h-3 w-3" />
                        مميز
                      </Badge>
                    )}
                  </div>
                  <h3 className={`font-bold group-hover:text-primary transition-colors ${
                    guide.featured ? 'text-2xl lg:text-3xl' : 'text-lg'
                  }`}>
                    {guide.title}
                  </h3>
                </CardHeader>
                <CardContent className={`${guide.featured ? 'px-8 pb-8' : 'px-5 pb-5'} pt-0`}>
                  <p className={`text-muted-foreground mb-4 ${
                    guide.featured ? 'text-base leading-relaxed' : 'text-sm line-clamp-2'
                  }`}>
                    {guide.excerpt || ''}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>15 دقيقة قراءة</span>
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
