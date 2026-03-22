import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, PlayCircle } from 'lucide-react'
import { getCourseBySlug, getAllCourses } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import { BreadcrumbSchema } from '@/components/StructuredData'
import Image from 'next/image'

interface CoursePageProps {
  params: { slug: string }
}

const levelLabels: Record<string, string> = {
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  advanced: 'متقدم',
}

export async function generateStaticParams() {
  try {
    const courses = await getAllCourses()
    return courses.map((c: any) => ({ slug: c.slug.current }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const course = await getCourseBySlug(params.slug)
  if (!course) return { title: 'الدورة غير موجودة' }
  return {
    title: course.metaTitle || course.title,
    description: course.metaDescription || course.description,
    alternates: { canonical: `/courses/${params.slug}/` },
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = await getCourseBySlug(params.slug)
  if (!course) notFound()

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'الدورات', url: 'https://mohamedalarbi.com/courses/' },
    { name: course.title, url: `https://mohamedalarbi.com/courses/${params.slug}/` },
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
                <Link href="/courses/" className="hover:text-foreground">الدورات</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{course.title}</span>
              </nav>
              <div className="flex items-center gap-2 mb-4">
                {course.level && (
                  <Badge variant="secondary" className="rounded-full">
                    {levelLabels[course.level] || course.level}
                  </Badge>
                )}
                {course.lessonsCount && (
                  <Badge variant="outline" className="rounded-full">
                    {course.lessonsCount} درس
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">{course.title}</h1>
              {course.description && (
                <p className="text-lg text-muted-foreground">{course.description}</p>
              )}
            </div>
          </div>
        </section>

        {course.coverImage && (
          <section className="pb-8">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden">
                  <Image
                    src={urlFor(course.coverImage).width(1200).height(600).url()}
                    alt={course.title}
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
            <div className="max-w-3xl mx-auto space-y-8">
              {course.youtubePlaylistUrl && (
                <div className="text-center p-8 rounded-2xl bg-muted/30 border">
                  <PlayCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h2 className="text-xl font-bold mb-4">شاهد الدورة على يوتيوب</h2>
                  <Button asChild size="lg" className="h-12 px-8 rounded-12">
                    <a href={course.youtubePlaylistUrl} target="_blank" rel="noopener noreferrer">
                      ابدأ المشاهدة <ArrowLeft className="h-4 w-4 mr-2" />
                    </a>
                  </Button>
                </div>
              )}

              {course.relatedGuides && course.relatedGuides.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">الأدلة المرتبطة بالدورة</h2>
                  <ul className="space-y-3">
                    {course.relatedGuides.map((guide: any) => (
                      <li key={guide._id}>
                        <Link
                          href={`/guides/${guide.slug.current}/`}
                          className="flex items-center gap-2 text-primary hover:underline font-medium"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          {guide.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center p-8 rounded-2xl bg-primary text-primary-foreground">
              <h2 className="text-2xl font-bold mb-4">هل تحتاج إلى مساعدة شخصية؟</h2>
              <p className="text-primary-foreground/80 mb-6">
                تواصل معي وسأساعدك في تطبيق ما تعلمته على متجرك
              </p>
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
