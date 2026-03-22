import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft,
  Share2,
  Bookmark,
} from 'lucide-react'
import { getBlogPostBySlug, getAllBlogPosts } from '@/lib/sanity.fetch'
import { urlFor } from '@/lib/sanity.image'
import { ArticleSchema, FAQSchema, BreadcrumbSchema } from '@/components/StructuredData'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'

interface BlogPostPageProps {
  params: { slug: string }
}

// Helper to format date in Arabic
function formatDate(dateString?: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  try {
    const posts = await getAllBlogPosts()
    return posts.map((post: any) => ({
      slug: post.slug.current,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

// Generate metadata for the page
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'المقال غير موجود',
    }
  }

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${params.slug}/`,
    },
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: post.ogImage ? [urlFor(post.ogImage).url()] : undefined,
    },
  }
}

// Portable Text components
const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) {
        return null
      }
      return (
        <div className="relative w-full h-64 md:h-96 my-8">
          <Image
            src={urlFor(value).url()}
            alt={value.alt || 'Image'}
            fill
            className="object-cover rounded-xl"
          />
        </div>
      )
    },
  },
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const breadcrumbItems = [
    { name: 'الرئيسية', url: 'https://mohamedalarbi.com/' },
    { name: 'المدونة', url: 'https://mohamedalarbi.com/blog/' },
    { name: post.title, url: `https://mohamedalarbi.com/blog/${params.slug}/` },
  ]

  return (
    <>
      <Header />
      
      {/* Structured Data */}
      <ArticleSchema
        title={post.title}
        description={post.excerpt || ''}
        url={`https://mohamedalarbi.com/blog/${params.slug}/`}
        image={post.ogImage ? urlFor(post.ogImage).url() : ''}
        datePublished={post.publishedAt || new Date().toISOString()}
        dateModified={post.publishedAt || new Date().toISOString()}
      />
      {post.faq && post.faq.length > 0 && (
        <FAQSchema 
          questions={post.faq.map((f: any) => ({ question: f.question, answer: f.answer }))} 
        />
      )}
      <BreadcrumbSchema items={breadcrumbItems} />
      
      <main>
        {/* Hero */}
        <section className="relative py-12 lg:py-16 bg-gradient-to-br from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-foreground">الرئيسية</Link>
                <span>/</span>
                <Link href="/blog/" className="hover:text-foreground">المدونة</Link>
                <span>/</span>
                <span className="text-foreground line-clamp-1">{post.title}</span>
              </nav>

              <Badge className="mb-4 rounded-full" variant="secondary">
                {post.category || 'عام'}
              </Badge>
              
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {post.author?.name || 'محمد العربي'}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime || 5} دقائق قراءة
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Cover Image */}
        {post.coverImage && (
          <section className="pb-8">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden">
                  <Image
                    src={urlFor(post.coverImage).width(1200).height(600).url()}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Content */}
        <section className="py-12">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <article className="prose prose-lg max-w-none">
                {/* Excerpt */}
                {post.excerpt && (
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8 border-r-4 border-primary pr-4">
                    {post.excerpt}
                  </p>
                )}

                {/* Body Content */}
                {post.body && (
                  <div className="prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
                    <PortableText value={post.body} components={portableTextComponents} />
                  </div>
                )}

                {/* FAQ */}
                {post.faq && post.faq.length > 0 && (
                  <section className="mt-12 pt-12 border-t">
                    <h2 className="text-2xl font-bold mb-6">الأسئلة الشائعة</h2>
                    <div className="space-y-4">
                      {post.faq.map((faq: any, index: number) => (
                        <Card key={index} className="border-0 shadow-card">
                          <CardContent className="p-6">
                            <h3 className="font-semibold mb-2">{faq.question}</h3>
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </section>
                )}
              </article>

              {/* Share */}
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">شارك المقال:</span>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center p-8 rounded-2xl bg-primary text-primary-foreground">
              <h2 className="text-2xl font-bold mb-4">
                هل تحتاج إلى مساعدة؟
              </h2>
              <p className="text-primary-foreground/80 mb-6">
                يمكنني مساعدتك في تطبيق ما تعلمته في متجرك
              </p>
              <Button asChild variant="secondary" className="h-12 px-8 rounded-12">
                <Link href="/contact/">
                  احصل على استشارة
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
