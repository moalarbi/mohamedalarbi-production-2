'use client'

import Link from 'next/link'
import { ArrowLeft, MessageCircle, Calendar, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            جاهز لبدء رحلتك في التجارة الإلكترونية؟
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            سواء كنت مبتدئاً وتبحث عن الدليل الصحيح، أو صاحب متجر وتريد تطوير أدائك، 
            أنا هنا لمساعدتك في تحقيق أهدافك.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="h-14 px-8 text-base rounded-12 gap-2">
              <Link href="/contact/">
                احصل على استشارة مجانية
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base rounded-12 gap-2">
              <Link href="/start-ecommerce/">
                ابدأ التعلم الآن
              </Link>
            </Button>
          </div>

          {/* Contact Options */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="border-0 shadow-card">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-1">واتساب</h3>
                <p className="text-sm text-muted-foreground mb-3">رد سريع خلال ساعات</p>
                <a 
                  href="https://wa.me/966500000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  تواصل عبر الواتساب
                </a>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-1">حجز موعد</h3>
                <p className="text-sm text-muted-foreground mb-3">اختر الوقت المناسب لك</p>
                <Link 
                  href="/contact/"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  احجز استشارتك
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-card">
              <CardContent className="p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                  <Phone className="h-6 w-6" />
                </div>
                <h3 className="font-semibold mb-1">اتصال مباشر</h3>
                <p className="text-sm text-muted-foreground mb-3">متاح في أوقات العمل</p>
                <a 
                  href="tel:+966500000000"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  +966 50 000 0000
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
