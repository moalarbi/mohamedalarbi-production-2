'use client'

import Link from 'next/link'
import { ShoppingCart, Youtube, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  resources: [
    { href: '/blog/', label: 'المقالات' },
    { href: '/guides/', label: 'الأدلة الشاملة' },
    { href: '/courses/', label: 'الدورات التعليمية' },
    { href: '/tools/', label: 'الأدوات المجانية' },
  ],
  services: [
    { href: '/services/', label: 'إنشاء المتاجر' },
    { href: '/services/', label: 'تطوير المتاجر' },
    { href: '/services/', label: 'التسويق الإلكتروني' },
    { href: '/services/', label: 'استشارات' },
  ],
  company: [
    { href: '/about/', label: 'عن محمد العربي' },
    { href: '/projects/', label: 'المشاريع' },
    { href: '/case-studies/', label: 'قصص النجاح' },
    { href: '/contact/', label: 'تواصل معي' },
  ],
  legal: [
    { href: '/privacy/', label: 'سياسة الخصوصية' },
    { href: '/terms/', label: 'شروط الاستخدام' },
  ],
}

const socialLinks = [
  { href: 'https://youtube.com', icon: Youtube, label: 'يوتيوب' },
  { href: 'https://twitter.com', icon: Twitter, label: 'تويتر' },
  { href: 'https://instagram.com', icon: Instagram, label: 'انستغرام' },
  { href: 'https://linkedin.com', icon: Linkedin, label: 'لينكد إن' },
]

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg">محمد العربي</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              دليلك الشامل لبناء ونمو المتاجر الإلكترونية في السعودية. 
              تعلم التجارة الإلكترونية خطوة بخطوة مع خبير متخصص.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold mb-4">المحتوى</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">الخدمات</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">الشركة</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-muted-foreground">
            <a href="mailto:contact@mohamedalarbi.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Mail className="h-4 w-4" />
              contact@mohamedalarbi.com
            </a>
            <a href="tel:+966500000000" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Phone className="h-4 w-4" />
              +966 50 000 0000
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              الرياض، السعودية
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} محمد العربي. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
