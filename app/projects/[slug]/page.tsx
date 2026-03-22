import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ExternalLink, Target, Lightbulb, TrendingUp } from 'lucide-react'
import { getProjectBySlug, getAllProjects } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import { BreadcrumbSchema } from '@/components/StructuredData'
import Image from 'next/image'

interface ProjectPageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  try {
    const projects = await getAllProjects()
    return projects.map((p: any) => ({ slug: p.slug.current }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug)
  if (!project) return { title: 'المشروع غير موجود' }
  return {
    title: project.metaTitle || project.title,
    description: project.metaDescription || project.description,
    alternates: { canonical: `/projects/${params.slug}/` },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug)
  if (!project) notFound()

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'المشاريع', url: 'https://mohamedalarbi.com/projects/' },
    { name: project.title, url: `https://mohamedalarbi.com/projects/${params.slug}/` },
  ]

  return (
    <>
      <Header />
      <BreadcrumbSchema items={breadcrumbItems} />
      <main>
        <section className="py-12 lg:py-16 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">الرئيسية</Link>
                <span>/</span>
                <Link href="/projects/" className="hover:text-foreground">المشاريع</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{project.title}</span>
              </nav>
              <div className="flex items-center gap-2 mb-4">
                {project.platform && (
                  <Badge variant="secondary" className="rounded-full">{project.platform}</Badge>
                )}
                {project.isActive !== undefined && (
                  <Badge variant={project.isActive ? 'default' : 'outline'} className="rounded-full">
                    {project.isActive ? 'نشط' : 'منتهي'}
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">{project.title}</h1>
              {project.description && (
                <p className="text-lg text-muted-foreground">{project.description}</p>
              )}
              {project.projectUrl && (
                <div className="mt-6">
                  <Button asChild className="rounded-12 gap-2">
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      زيارة المتجر
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {project.coverImage && (
          <section className="pb-8">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden">
                  <Image
                    src={urlFor(project.coverImage).width(1200).height(600).url()}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-8">
              {(project.challenge || project.solution || project.result) && (
                <div className="grid md:grid-cols-3 gap-6">
                  {project.challenge && (
                    <Card className="border-0 shadow-card">
                      <CardContent className="p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600 mb-4">
                          <Target className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold mb-2">التحدي</h3>
                        <p className="text-muted-foreground text-sm">{project.challenge}</p>
                      </CardContent>
                    </Card>
                  )}
                  {project.solution && (
                    <Card className="border-0 shadow-card">
                      <CardContent className="p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-4">
                          <Lightbulb className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold mb-2">الحل</h3>
                        <p className="text-muted-foreground text-sm">{project.solution}</p>
                      </CardContent>
                    </Card>
                  )}
                  {project.result && (
                    <Card className="border-0 shadow-card">
                      <CardContent className="p-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600 mb-4">
                          <TrendingUp className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold mb-2">النتيجة</h3>
                        <p className="text-muted-foreground text-sm">{project.result}</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {project.gallery && project.gallery.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">صور المشروع</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.gallery.map((img: any, i: number) => (
                      <div key={i} className="relative h-56 rounded-xl overflow-hidden">
                        <Image
                          src={urlFor(img).width(800).height(450).url()}
                          alt={img.alt || project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center p-8 rounded-2xl bg-primary text-primary-foreground">
              <h2 className="text-2xl font-bold mb-4">تريد نتائج مشابهة؟</h2>
              <p className="text-primary-foreground/80 mb-6">تواصل معي وسنعمل معاً على بناء مشروعك</p>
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
