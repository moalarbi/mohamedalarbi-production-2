'use client'

import Link from 'next/link'
import { ArrowLeft, Store, TrendingUp, Megaphone, Lightbuld, Briefcase, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const services = [
  {
    title: 'إنشاء متجر إلكتروني',
    description: 'بناء متجر احترافي على منصة سلة جاهز للمبيعات',
    icon: Store,
    features: [
      'تصميم احترافي متجاوب',
      'إعداد المنتجات والتصنيفات',
      'ربط بوابات الدفع',
      'إعداد الشحن والتوصيل',
    ],
    price: 'يبدأ من 2,500 ر.س',
    slug: 'store-creation',
  },
  {
    title: 'تطوير المتاجر',
    description: 'تحسين وتحديث متجرك الحالي لزيادة المبيعات',
    icon: TrendingUp,
    features: [
      'تحليل شامل للمتجر',
      'تحسين تجربة المستخدم',
      'تحسين معدلات التحويل',
      'تقرير توصيات مفصل',
    ],
    price: 'يبدأ من 1,500 ر.س',
    slug: 'store-development',
  },
  {
    title: 'التسويق الإلكتروني',
    description: 'استراتيجيات تسويقية فعالة لزيادة المبيعات',
    icon: Megaphone,
    features: [
      'إدارة حملات إعلانية',
      'تسويق عبر السوشيال ميديا',
      'تحسين محركات البحث',
      'تقارير أدور شهرية',
    ],
    price: 'يبدأ من 3,000 ر.س/شهر',
    slug: 'marketing',
  },
  {
    title: 'استشارات التجارة الإلكترونية',
    description: 'جلسات استشارية شخصية لحل تحديات متجرك',
    icon: Briefcase,
    features: [
      'جلسة استشارية 60 دقيقة',
      'خطة عمل مخصصة',
      'متابعة بعد الجلسة',
      'دعم عبر الواتساب',
    ],
    price: '500 ر.س/جلسة',
    slug: 'consulting',
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Badge variant="secondary" className="mb-3 rounded-full">
              <Briefcase className="h-3.5 w-3.5 ml-1" />
              خدماتي
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              خدمات احترافية لنجاح متجرك
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              احصل على خدمات متخصصة لبناء وتطوير متجرك الإلكتروني
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 rounded-12 gap-2 self-start sm:self-auto">
            <Link href="/services/">
              عرض جميع الخدمات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300">
              <CardHeader className="p-6 pb-0">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <Badge variant="secondary" className="rounded-full">
                    {service.price}
                  </Badge>
                </div>
                <h3 className="font-bold text-xl mt-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardHeader>
              <CardContent className="p-6 pt-4">
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="w-full h-11 rounded-12">
                  <Link href={`/services/${service.slug}/`}>
                    تفاصيل الخدمة
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center p-8 rounded-2xl bg-primary/5 border border-primary/10">
          <h3 className="text-xl font-bold mb-2">هل تحتاج إلى خدمة مخصصة؟</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            تواصل معي لنناقش احتياجات متجرك ونطور حلاً مخصصاً لك
          </p>
          <Button asChild className="h-11 rounded-12">
            <Link href="/contact/">اطلب استشارة مجانية</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
