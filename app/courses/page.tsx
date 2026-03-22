import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PlayCircle, ArrowLeft } from 'lucide-react'
import { getAllCourses } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'الدورات التعليمية',
  description: 'دورات مجانية ومدفوعة في التجارة الإلكترونية والتسويق الرقمي.',
  alternates: { canonical: '/courses/' },
}

const levelLabels: Record<string, string> = {
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  advanced: 'متقدم',
}

export default async function CoursesPage() {
  let courses: any[] = []
  try {
    courses = await getAllCourses()
  } catch (error) {
    console.error('Error fetching courses:', error)
  }

  const fallbackCourses = [
    { _id: '1', title: 'دورة التجارة الإلكترونية للمبتدئين', description: 'ابدأ رحلتك في عالم التجارة الإلكترونية من الصفر.', slug: { current: 'ecommerce-beginners-course' }, lessonsCount: 12, level: 'beginner' },
    { _id: '2', title: 'دورة منصة سلة المتكاملة', description: 'احترف إدارة متجرك على منصة سلة.', slug: { current: 'salla-complete-course' }, lessonsCount: 20, level: 'intermediate' },
    { _id: '3', title: 'دورة التسويق الرقمي للمتاجر', description: 'استراتيجيات تسويقية فعالة لزيادة مبيعاتك.', slug: { current: 'digital-marketing-stores-course' }, lessonsCount: 15, level: 'advanced' },
  ]

  const displayCourses = courses.length > 0 ? courses : fallbackCourses

  return (
    <>
      <Header />
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">الدورات التعليمية</h1>
              <p className="text-lg text-muted-foreground">
                دورات عملية لتعلم التجارة الإلكترونية والتسويق الرقمي خطوة بخطوة
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayCourses.map((course: any) => (
                <Card key={course._id} className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <Link href={`/courses/${course.slug.current}/`}>
                    {course.coverImage ? (
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image src={urlFor(course.coverImage).width(600).height(300).url()} alt={course.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <PlayCircle className="h-16 w-16 text-primary/40" />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-4">
                        {course.level && (
                          <Badge variant="secondary" className="rounded-full text-xs">
                            {levelLabels[course.level] || course.level}
                          </Badge>
                        )}
                        {course.lessonsCount && (
                          <span className="text-xs text-muted-foreground">{course.lessonsCount} درس</span>
                        )}
                      </div>
                      <h2 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">{course.title}</h2>
                      {course.description && (
                        <p className="text-muted-foreground text-sm line-clamp-3">{course.description}</p>
                      )}
                      <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium">
                        ابدأ الدورة <ArrowLeft className="h-4 w-4" />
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
