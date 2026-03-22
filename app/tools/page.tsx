import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wrench, ArrowLeft } from 'lucide-react'
import { getAllTools } from '@/lib/sanity.fetch'

export const metadata: Metadata = {
  title: 'الأدوات المجانية',
  description: 'أدوات مجانية لمساعدتك في بناء وتنمية متجرك الإلكتروني.',
  alternates: { canonical: '/tools/' },
}

const toolTypeLabels: Record<string, string> = {
  generator: 'مولّد',
  calculator: 'حاسبة',
  analyzer: 'محلّل',
  checker: 'فاحص',
  planner: 'مخطط',
}

export default async function ToolsPage() {
  let tools: any[] = []
  try {
    tools = await getAllTools()
  } catch (error) {
    console.error('Error fetching tools:', error)
  }

  const fallbackTools = [
    { _id: '1', title: 'مولد أسماء المتاجر', description: 'احصل على أفكار مميزة لاسم متجرك الإلكتروني.', slug: { current: 'store-name-generator' }, toolType: 'generator' },
    { _id: '2', title: 'مولد أوصاف المنتجات', description: 'أنشئ أوصاف منتجات جذابة تزيد المبيعات.', slug: { current: 'product-description-generator' }, toolType: 'generator' },
    { _id: '3', title: 'حاسبة هامش الربح', description: 'احسب هامش ربحك وسعر البيع المثالي.', slug: { current: 'profit-margin-calculator' }, toolType: 'calculator' },
    { _id: '4', title: 'مخطط التقويم التسويقي', description: 'خطط حملاتك التسويقية بذكاء.', slug: { current: 'marketing-calendar-planner' }, toolType: 'planner' },
    { _id: '5', title: 'محلل المنافسين', description: 'حلل منافسيك واكتشف نقاط قوتهم وضعفهم.', slug: { current: 'competitor-analyzer' }, toolType: 'analyzer' },
    { _id: '6', title: 'فاحص صحة المتجر', description: 'افحص متجرك واكتشف نقاط التحسين.', slug: { current: 'store-health-checker' }, toolType: 'checker' },
  ]

  const displayTools = tools.length > 0 ? tools : fallbackTools

  return (
    <>
      <Header />
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">الأدوات المجانية</h1>
              <p className="text-lg text-muted-foreground">
                أدوات عملية مجانية تساعدك على بناء وتنمية متجرك الإلكتروني
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayTools.map((tool: any) => (
                <Card
                  key={tool._id}
                  className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
                >
                  <Link href={`/tools/${tool.slug.current}/`}>
                    <CardContent className="p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                        <Wrench className="h-6 w-6" />
                      </div>
                      {tool.toolType && (
                        <Badge variant="secondary" className="mb-3 rounded-full text-xs">
                          {toolTypeLabels[tool.toolType] || tool.toolType}
                        </Badge>
                      )}
                      <h2 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors">
                        {tool.title}
                      </h2>
                      {tool.description && (
                        <p className="text-muted-foreground text-sm line-clamp-3">{tool.description}</p>
                      )}
                      <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium">
                        استخدم الأداة <ArrowLeft className="h-4 w-4" />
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
