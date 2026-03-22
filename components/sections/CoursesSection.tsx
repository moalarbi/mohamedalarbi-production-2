'use client'

import Link from 'next/link'
import { ArrowLeft, Play, Video, Users, Clock, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const courses = [
  {
    title: 'دورة التجارة الإلكترونية للمبتدئين',
    description: 'تعلم أساسيات التجارة الإلكترونية من الصفر حتى إطلاق متجرك الأول',
    lessons: 24,
    duration: '6 ساعات',
    students: 12500,
    level: 'مبتدئ',
    slug: 'ecommerce-beginners',
    featured: true,
  },
  {
    title: 'دورة منصة سلة الاحترافية',
    description: 'أتقن بناء المتاجر باستخدام منصة سلة بشكل احترافي',
    lessons: 18,
    duration: '4 ساعات',
    students: 8300,
    level: 'متوسط',
    slug: 'salla-pro',
    featured: false,
  },
  {
    title: 'استراتيجيات التسويق الرقمي',
    description: 'تعلم كيفية تسويق متجرك وجذب عملاء بشكل فعال',
    lessons: 20,
    duration: '5 ساعات',
    students: 9600,
    level: 'متوسط',
    slug: 'digital-marketing',
    featured: false,
  },
]

export function CoursesSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <Badge variant="secondary" className="mb-3 rounded-full">
              <Video className="h-3.5 w-3.5 ml-1" />
              دورات يوتيوب
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              دورات تعليمية مجانية
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              تعلم التجارة الإلكترونية من خلال دورات فيديو مجانية على يوتيوب
            </p>
          </div>
          <Button asChild variant="outline" className="h-11 rounded-12 gap-2 self-start sm:self-auto">
            <Link href="/courses/">
              عرض جميع الدورات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card key={index} className={`group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 ${
              course.featured ? 'md:col-span-2 lg:col-span-1' : ''
            }`}>
              <Link href={`/courses/${course.slug}/`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {course.level}
                    </Badge>
                    {course.featured && (
                      <Badge className="rounded-full bg-primary text-primary-foreground text-xs gap-1">
                        <Star className="h-3 w-3" />
                        الأكثر مشاهدة
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Play className="h-4 w-4" />
                      {course.lessons} درس
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {course.students.toLocaleString('ar-SA')} متعلم
                    </span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        {/* YouTube CTA */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 text-white text-center">
          <h3 className="text-xl font-bold mb-2">اشترك في قناتي على يوتيوب</h3>
          <p className="text-white/80 mb-6 max-w-md mx-auto">
            احصل على أحدث الدورات والنصائح مباشرة على قناتي
          </p>
          <Button asChild variant="secondary" className="h-11 rounded-12 gap-2 bg-white text-red-600 hover:bg-white/90">
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <Play className="h-4 w-4" />
              اشترك الآن
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
