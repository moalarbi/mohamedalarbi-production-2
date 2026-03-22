import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, ArrowLeft } from 'lucide-react'
import { getAllGuides } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'الأدلة الشاملة',
  description: 'أدلة شاملة ومفصلة في مجال التجارة الإلكترونية والتسويق الرقمي.',
  alternates: { canonical: '/guides/' },
}

export default async function GuidesPage() {
  let guides: any[] = []
  try {
    guides = await getAllGuides()
  } catch (error) {
    console.error('Error fetching guides:', error)
  }

  const fallbackGuides = [
    { _id: '1', title: 'دليل التجارة الإلكترونية في السعودية 2024', excerpt: 'كل ما تحتاج معرفته لبدء متجرك الإلكتروني.', slug: { current: 'ecommerce-in-saudi-arabia' } },
    { _id: '2', title: 'دليل إعداد متجر سلة', excerpt: 'خطوات عملية لإنشاء وإعداد متجرك على منصة سلة.', slug: { current: 'salla-store-setup-guide' } },
    { _id: '3', title: 'دليل التسويق عبر السوشيال ميديا', excerpt: 'استراتيجيات التسويق الفعّال لمتجرك عبر منصات التواصل.', slug: { current: 'social-media-marketing-guide' } },
  ]

  const displayGuides = guides.length > 0 ? guides : fallbackGuides

  return (
    <>
      <Header />
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">الأدلة الشاملة</h1>
              <p className="text-lg text-muted-foreground">
                أدلة مفصلة خطوة بخطوة لمساعدتك في بناء متجرك وتنمية أعمالك
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayGuides.map((guide: any) => (
                <Card key={guide._id} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <Link href={`/guides/${guide.slug.current}/`}>
                    {guide.coverImage && (
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={urlFor(guide.coverImage).width(600).height(300).url()}
                          alt={guide.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    {!guide.coverImage && (
                      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <BookOpen className="h-16 w-16 text-primary/40" />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-4 rounded-full text-xs">دليل شامل</Badge>
                      <h2 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {guide.title}
                      </h2>
                      {guide.excerpt && (
                        <p className="text-muted-foreground text-sm line-clamp-3">{guide.excerpt}</p>
                      )}
                      <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium">
                        اقرأ الدليل <ArrowLeft className="h-4 w-4" />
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
