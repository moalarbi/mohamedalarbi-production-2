import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, ArrowLeft, TrendingUp } from 'lucide-react'
import { getServiceBySlug, getAllServices } from '@/lib/sanity.fetch'
import { BreadcrumbSchema } from '@/components/StructuredData'
import { PortableText } from '@portabletext/react'

interface ServicePageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  try {
    const services = await getAllServices()
    return services.map((s: any) => ({ slug: s.slug.current }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)
  if (!service) return { title: 'الخدمة غير موجودة' }
  return {
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.shortDescription,
    alternates: { canonical: `/services/${params.slug}/` },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await getServiceBySlug(params.slug)
  if (!service) notFound()

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'الخدمات', url: 'https://mohamedalarbi.com/services/' },
    { name: service.title, url: `https://mohamedalarbi.com/services/${params.slug}/` },
  ]

  return (
    <>
      <Header />
      <BreadcrumbSchema items={breadcrumbItems} />
      <main>
        <section className="py-12 lg:py-16 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">الرئيسية</Link>
                <span>/</span>
                <Link href="/services/" className="hover:text-foreground">الخدمات</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{service.title}</span>
              </nav>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">{service.title}</h1>
              {service.shortDescription && (
                <p className="text-lg text-muted-foreground">{service.shortDescription}</p>
              )}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {service.fullDescription && (
                  <article className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
                    <PortableText value={service.fullDescription} />
                  </article>
                )}

                {service.features && service.features.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold mb-4">ما يشمله الخدمة</h2>
                    <ul className="space-y-3">
                      {service.features.map((feature: string, i: number) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.results && service.results.length > 0 && (
                  <div>
                    <h2 className="text-xl font-bold mb-4">النتائج المتوقعة</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {service.results.map((result: string, i: number) => (
                        <Card key={i} className="border-0 shadow-card">
                          <CardContent className="p-4 flex items-center gap-3">
                            <TrendingUp className="h-5 w-5 text-primary shrink-0" />
                            <span className="text-sm">{result}</span>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <Card className="border-0 shadow-soft sticky top-8">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-lg mb-4">مهتم بهذه الخدمة؟</h3>
                    <p className="text-muted-foreground text-sm mb-6">تواصل معي الآن للحصول على تفاصيل وعرض سعر</p>
                    <Button asChild size="lg" className="w-full rounded-12 gap-2">
                      <a href={service.ctaLink || 'https://wa.me/966500000000'} target="_blank" rel="noopener noreferrer">
                        {service.ctaText || 'تواصل الآن'} <ArrowLeft className="h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
