import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Home, Search, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[60vh] flex items-center justify-center py-16">
        <div className="container">
          <div className="max-w-md mx-auto text-center">
            <div className="text-9xl font-bold text-primary/20 mb-4">404</div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
              الصفحة غير موجودة
            </h1>
            <p className="text-muted-foreground mb-8">
              عذراً، الصفحة التي تبحث عنها غير موجودة أو قد تم نقلها.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="h-12 px-6 rounded-12 gap-2">
                <Link href="/">
                  <Home className="h-5 w-5" />
                  العودة للرئيسية
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-6 rounded-12 gap-2">
                <Link href="/blog/">
                  <Search className="h-5 w-5" />
                  استعرض المقالات
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
