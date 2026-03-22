import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowLeft } from 'lucide-react'
import { getAllServices } from '@/lib/sanity.fetch'

export const metadata: Metadata = {
  title: 'الخدمات',
  description: 'خدمات احترافية في بناء المتاجر الإلكترونية والتسويق الرقمي.',
  alternates: { canonical: '/services/' },
}

export default async function ServicesPage() {
  let services: any[] = []
  try {
    services = await getAllServices()
  } catch (error) {
    console.error('Error fetching services:', error)
  }

  const fallbackServices = [
    {
      _id: '1',
      title: 'بناء متجر إلكتروني',
      shortDescription: 'إنشاء متجر احترافي على منصة سلة أو زد.',
      features: ['تصميم احترافي', 'إعداد المنتجات', 'ربط بوابة الدفع', 'تحسين SEO'],
      slug: { current: 'store-building' },
    },
    {
      _id: '2',
      title: 'إدارة التسويق الرقمي',
      shortDescription: 'استراتيجية تسويق شاملة لزيادة مبيعات متجرك.',
      features: ['إدارة السوشيال ميديا', 'إعلانات مدفوعة', 'تحليل البيانات', 'تقارير شهرية'],
      slug: { current: 'digital-marketing-management' },
    },
    {
      _id: '3',
      title: 'استشارة التجارة الإلكترونية',
      shortDescription: 'جلسة استشارية مع خبير لتحليل وضع متجرك.',
      features: ['تحليل المتجر الحالي', 'خطة عمل مخصصة', 'توصيات عملية', 'متابعة لمدة شهر'],
      slug: { current: 'ecommerce-consulting' },
    },
  ]

  const displayServices = services.length > 0 ? services : fallbackServices

  return (
    <>
      <Header />
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">الخدمات</h1>
              <p className="text-lg text-muted-foreground">
                خدمات احترافية لمساعدتك في بناء متجر ناجح وتنمية أعمالك الرقمية
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayServices.map((service: any) => (
                <Card
                  key={service._id}
                  className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <CardContent className="p-6 flex flex-col flex-1">
                    <h2 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h2>
                    {service.shortDescription && (
                      <p className="text-muted-foreground text-sm mb-6">{service.shortDescription}</p>
                    )}
                    {service.features && service.features.length > 0 && (
                      <ul className="space-y-2 mb-6 flex-1">
                        {service.features.map((feature: string, i: number) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Button asChild className="w-full rounded-12 gap-2 mt-auto">
                      <Link href={`/services/${service.slug.current}/`}>
                        اعرف أكثر <ArrowLeft className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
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
