'use client'

import Link from 'next/link'
import { ArrowLeft, Wrench, Sparkles, FileCheck, Lightbulb, FileText, BarChart3, ClipboardList, Target, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const tools = [
  {
    title: 'مولد أسماء المتاجر',
    description: 'احصل على أفكار مميزة لاسم متجرك الإلكتروني',
    icon: Sparkles,
    slug: 'store-name-generator',
  },
  {
    title: 'مولد أوصاف المنتجات',
    description: 'أنشئ أوصاف منتجات جذابة تزيد المبيعات',
    icon: FileText,
    slug: 'product-description-generator',
  },
  {
    title: 'مولد أفكار العروض',
    description: 'اكتشف عروض تسويقية فعالة لمتجرك',
    icon: Lightbulb,
    slug: 'offer-ideas-generator',
  },
  {
    title: 'قائمة إطلاق المتجر',
    description: 'تأكد من جاهزية متجرك قبل الإطلاق الرسمي',
    icon: ClipboardList,
    slug: 'store-launch-checklist',
  },
  {
    title: 'تحليل المنافسين',
    description: 'قالب لتحليل منافسيك وتحديد نقاط القوة',
    icon: BarChart3,
    slug: 'competitor-analysis-template',
  },
  {
    title: 'استراتيجية المحتوى',
    description: 'خطط محتوى التسويق لمتجرك بشكل احترافي',
    icon: Calendar,
    slug: 'content-strategy-template',
  },
]

export function ToolsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Badge variant="secondary" className="mb-3 rounded-full">
              <Wrench className="h-3.5 w-3.5 ml-1" />
              أدوات مجانية
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              أدوات لنجاح متجرك
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              مجموعة من الأدوات والقوالب المجانية لمساعدتك في بناء وتطوير متجرك
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 rounded-12 gap-2 self-start sm:self-auto">
            <Link href="/tools/">
              عرض جميع الأدوات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Tools Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <Card key={index} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <Link href={`/tools/${tool.slug}/`}>
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <tool.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {tool.description}
                  </p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            هل تحتاج إلى أدوات أكثر تخصصاً؟
          </p>
          <Button asChild variant="outline" className="h-11 rounded-12">
            <Link href="/contact/">اطلب أداة مخصصة</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
