import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft } from 'lucide-react'
import { getGuideBySlug, getAllGuides } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import { BreadcrumbSchema } from '@/components/StructuredData'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'

interface GuidePageProps {
  params: { slug: string }
}

const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) return null
      return (
        <div className="relative w-full h-64 md:h-96 my-8">
          <Image src={urlFor(value).url()} alt={value.alt || ''} fill className="object-cover rounded-xl" />
        </div>
      )
    },
  },
}

export async function generateStaticParams() {
  try {
    const guides = await getAllGuides()
    return guides.map((g: any) => ({ slug: g.slug.current }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const guide = await getGuideBySlug(params.slug)
  if (!guide) return { title: 'الدليل غير موجود' }
  return {
    title: guide.metaTitle || guide.title,
    description: guide.metaDescription || guide.excerpt,
    alternates: { canonical: `/guides/${params.slug}/` },
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await getGuideBySlug(params.slug)
  if (!guide) notFound()

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'الأدلة', url: 'https://mohamedalarbi.com/guides/' },
    { name: guide.title, url: `https://mohamedalarbi.com/guides/${params.slug}/` },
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
                <Link href="/guides/" className="hover:text-foreground">الأدلة</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{guide.title}</span>
              </nav>
              <Badge className="mb-4 rounded-full" variant="secondary">دليل شامل</Badge>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">{guide.title}</h1>
            </div>
          </div>
        </section>

        {guide.coverImage && (
          <section className="pb-8">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden">
                  <Image src={urlFor(guide.coverImage).width(1200).height(600).url()} alt={guide.title} fill className="object-cover" priority />
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <article className="prose prose-lg max-w-none">
                {guide.excerpt && (
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8 border-r-4 border-primary pr-4">
                    {guide.excerpt}
                  </p>
                )}
                {guide.body && (
                  <div className="prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
                    <PortableText value={guide.body} components={portableTextComponents} />
                  </div>
                )}
                {guide.faq && guide.faq.length > 0 && (
                  <section className="mt-12 pt-12 border-t">
                    <h2 className="text-2xl font-bold mb-6">الأسئلة الشائعة</h2>
                    <div className="space-y-4">
                      {guide.faq.map((faq: any, index: number) => (
                        <Card key={index} className="border-0 shadow-card">
                          <CardContent className="p-6">
                            <h3 className="font-semibold mb-2">{faq.question}</h3>
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </section>
                )}
              </article>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center p-8 rounded-2xl bg-primary text-primary-foreground">
              <h2 className="text-2xl font-bold mb-4">هل تحتاج إلى مساعدة؟</h2>
              <p className="text-primary-foreground/80 mb-6">يمكنني مساعدتك في تطبيق ما تعلمته في متجرك</p>
              <Button asChild variant="secondary" className="h-12 px-8 rounded-12">
                <Link href="/services/">استعرض خدماتي <ArrowLeft className="h-4 w-4 mr-2" /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
