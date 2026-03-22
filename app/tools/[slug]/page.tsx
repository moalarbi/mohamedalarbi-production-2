import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ExternalLink, Wrench } from 'lucide-react'
import { getToolBySlug, getAllTools } from '@/lib/sanity.fetch'
import { BreadcrumbSchema } from '@/components/StructuredData'
import { PortableText } from '@portabletext/react'

interface ToolPageProps {
  params: { slug: string }
}

const toolTypeLabels: Record<string, string> = {
  generator: 'مولّد',
  calculator: 'حاسبة',
  analyzer: 'محلّل',
  checker: 'فاحص',
  planner: 'مخطط',
}

export async function generateStaticParams() {
  try {
    const tools = await getAllTools()
    return tools.map((t: any) => ({ slug: t.slug.current }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = await getToolBySlug(params.slug)
  if (!tool) return { title: 'الأداة غير موجودة' }
  return {
    title: tool.metaTitle || tool.title,
    description: tool.metaDescription || tool.description,
    alternates: { canonical: `/tools/${params.slug}/` },
  }
}

export default async function ToolPage({ params }: ToolPageProps) {
  const tool = await getToolBySlug(params.slug)
  if (!tool) notFound()

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'الأدوات', url: 'https://mohamedalarbi.com/tools/' },
    { name: tool.title, url: `https://mohamedalarbi.com/tools/${params.slug}/` },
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
                <Link href="/tools/" className="hover:text-foreground">الأدوات</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{tool.title}</span>
              </nav>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
                <Wrench className="h-8 w-8" />
              </div>
              {tool.toolType && (
                <Badge className="mb-4 rounded-full" variant="secondary">
                  {toolTypeLabels[tool.toolType] || tool.toolType}
                </Badge>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">{tool.title}</h1>
              {tool.description && (
                <p className="text-lg text-muted-foreground">{tool.description}</p>
              )}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="max-w-3xl mx-auto space-y-8">
              {tool.externalUrl && (
                <div className="text-center p-8 rounded-2xl bg-muted/30 border">
                  <h2 className="text-xl font-bold mb-4">استخدم الأداة</h2>
                  <Button asChild size="lg" className="h-12 px-8 rounded-12 gap-2">
                    <a href={tool.externalUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      افتح الأداة
                    </a>
                  </Button>
                </div>
              )}

              {tool.body && (
                <article className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
                  <PortableText value={tool.body} />
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center p-8 rounded-2xl bg-primary text-primary-foreground">
              <h2 className="text-2xl font-bold mb-4">تحتاج إلى مساعدة؟</h2>
              <p className="text-primary-foreground/80 mb-6">تواصل معي وسأساعدك مباشرة</p>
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
