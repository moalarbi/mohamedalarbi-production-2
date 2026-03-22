import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Briefcase, ArrowLeft } from 'lucide-react'
import { getAllProjects } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'المشاريع',
  description: 'استعرض أعمالي ومشاريع التجارة الإلكترونية التي أنجزتها.',
  alternates: { canonical: '/projects/' },
}

export default async function ProjectsPage() {
  let projects: any[] = []
  try {
    projects = await getAllProjects()
  } catch (error) {
    console.error('Error fetching projects:', error)
  }

  const fallbackProjects = [
    { _id: '1', title: 'متجر الأزياء النسائية', description: 'بناء متجر متكامل على منصة سلة لأزياء نسائية.', slug: { current: 'fashion-store' }, platform: 'سلة', isActive: true },
    { _id: '2', title: 'متجر المستلزمات المنزلية', description: 'تطوير وإدارة متجر منتجات منزلية متخصصة.', slug: { current: 'home-supplies-store' }, platform: 'زد', isActive: true },
    { _id: '3', title: 'متجر العناية بالبشرة', description: 'إنشاء وتسويق متجر منتجات تجميل وعناية.', slug: { current: 'skincare-store' }, platform: 'سلة', isActive: false },
  ]

  const displayProjects = projects.length > 0 ? projects : fallbackProjects

  return (
    <>
      <Header />
      <main>
        <section className="py-16 lg:py-20 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">المشاريع</h1>
              <p className="text-lg text-muted-foreground">
                نماذج من أعمالي ومشاريع التجارة الإلكترونية التي ساهمت في بنائها
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProjects.map((project: any) => (
                <Card
                  key={project._id}
                  className="group border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <Link href={`/projects/${project.slug.current}/`}>
                    {project.coverImage ? (
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={urlFor(project.coverImage).width(600).height(300).url()}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <Briefcase className="h-16 w-16 text-primary/40" />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {project.platform && (
                          <Badge variant="secondary" className="rounded-full text-xs">{project.platform}</Badge>
                        )}
                        {project.isActive !== undefined && (
                          <Badge
                            variant={project.isActive ? 'default' : 'outline'}
                            className="rounded-full text-xs"
                          >
                            {project.isActive ? 'نشط' : 'منتهي'}
                          </Badge>
                        )}
                      </div>
                      <h2 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h2>
                      {project.description && (
                        <p className="text-muted-foreground text-sm line-clamp-3">{project.description}</p>
                      )}
                      <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium">
                        عرض التفاصيل <ArrowLeft className="h-4 w-4" />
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
