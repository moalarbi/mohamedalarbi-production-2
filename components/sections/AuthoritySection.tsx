'use client'

import Link from 'next/link'
import { CheckCircle, Award, Target, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const expertiseAreas = [
  {
    icon: Target,
    title: 'استراتيجيات النمو',
    description: 'خطط عملية لزيادة المبيعات وتوسيع نطاق المتجر',
  },
  {
    icon: Lightbulb,
    title: 'أفكار المشاريع',
    description: 'اكتشاف فرص ربحية في سوق التجارة الإلكترونية',
  },
  {
    icon: Award,
    title: 'تطوير المتاجر',
    description: 'تحسين أداء المتاجر وزيادة معدلات التحويل',
  },
]

const achievements = [
  'خبير معتمد في التجارة الإلكترونية',
  'مؤسس أكثر من 100 متجر ناجح',
  'مدرب معتمد في منصة سلة',
  'يوتيوبر متخصص في التجارة الإلكترونية',
]

export function AuthoritySection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
              خبير التجارة الإلكترونية في السعودية
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              أنا محمد العربي، أعمل في مجال التجارة الإلكترونية منذ أكثر من 7 سنوات. 
              ساعدت المئات من رواد الأعمال في بناء متاجرهم الإلكترونية وتحقيق مبيعات 
              تتجاوز ملايين الريالات.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              من خلال قناتي على يوتيوب والمحتوى الذي أنشره، أسعى لنشر المعرفة 
              والخبرة في مجال التجارة الإلكترونية لمساعدة أكبر عدد ممكن من 
              الشباب السعودي في بناء مشاريعهم الخاصة.
            </p>

            {/* Achievements List */}
            <ul className="space-y-3 mb-8">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{achievement}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="outline" className="h-12 px-6 rounded-12">
              <Link href="/about/">تعرف علي أكثر</Link>
            </Button>
          </div>

          {/* Expertise Cards */}
          <div className="order-1 lg:order-2 grid gap-4">
            {expertiseAreas.map((area, index) => (
              <Card key={index} className="border-0 shadow-card hover:shadow-soft transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
                      <area.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{area.title}</h3>
                      <p className="text-muted-foreground text-sm">{area.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Stats Card */}
            <Card className="border-0 shadow-card bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold">7+</p>
                    <p className="text-sm text-primary-foreground/80">سنوات خبرة</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">100+</p>
                    <p className="text-sm text-primary-foreground/80">متجر تم بناؤه</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">50K+</p>
                    <p className="text-sm text-primary-foreground/80">متابع</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
