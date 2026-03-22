'use client'

import Link from 'next/link'
import { ArrowLeft, Play, TrendingUp, Users, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface HeroSectionCMSProps {
  heroTitle?: string
  heroDescription?: string
  primaryCTA?: string
  primaryCTALink?: string
  secondaryCTA?: string
  secondaryCTALink?: string
}

export function HeroSectionCMS({
  heroTitle = 'دليلك الشامل لـبناء ونمو المتاجر الإلكترونية في السعودية',
  heroDescription = 'تعلم التجارة الإلكترونية خطوة بخطوة، واكتشف أفضل الاستراتيجيات لبناء متجر ناجح وزيادة المبيعات بشكل مستدام.',
  primaryCTA = 'ابدأ رحلتك في التجارة الإلكترونية',
  primaryCTALink = '/start-ecommerce/',
  secondaryCTA = 'استعرض الأدلة',
  secondaryCTALink = '/guides/',
}: HeroSectionCMSProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/30 py-16 lg:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="flex flex-col items-start gap-6 text-right">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium rounded-full">
              <TrendingUp className="h-4 w-4 ml-2" />
              خبير التجارة الإلكترونية في السعودية
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight tracking-tight">
              {heroTitle}
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              {heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <Button asChild size="lg" className="h-14 px-8 text-base rounded-12 gap-2">
                <Link href={primaryCTALink}>
                  {primaryCTA}
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base rounded-12 gap-2">
                <Link href={secondaryCTALink}>
                  <Play className="h-5 w-5" />
                  {secondaryCTA}
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-6 pt-6 border-t w-full">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Store className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">+100</p>
                  <p className="text-sm text-muted-foreground">متجر تم بناؤه</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">+50K</p>
                  <p className="text-sm text-muted-foreground">متابع على يوتيوب</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">+10M</p>
                  <p className="text-sm text-muted-foreground">ريال مبيعات</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image/Visual */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/10" />
              
              {/* Inner Content */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary to-green-800 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <Store className="h-20 w-20 mx-auto mb-6 opacity-90" />
                  <h3 className="text-2xl font-bold mb-2">ابدأ متجرك الآن</h3>
                  <p className="text-white/80 text-sm">خطوات عملية نحو النجاح</p>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 right-1/4 bg-white rounded-2xl shadow-soft p-4 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">نمو المبيعات</p>
                    <p className="font-bold text-green-600">+150%</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-1/4 bg-white rounded-2xl shadow-soft p-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">عملاء سعداء</p>
                    <p className="font-bold text-primary">+1000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
