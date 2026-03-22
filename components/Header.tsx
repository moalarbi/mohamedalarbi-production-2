'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingCart, BookOpen, Wrench, Phone, User, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

const navItems = [
  { href: '/', label: 'الرئيسية' },
  { href: '/start-ecommerce/', label: 'ابدأ التجارة' },
  {
    href: '/blog/',
    label: 'المقالات',
    children: [
      { href: '/blog/', label: 'جميع المقالات' },
      { href: '/guides/', label: 'الأدلة الشاملة' },
    ],
  },
  { href: '/courses/', label: 'الدورات' },
  { href: '/tools/', label: 'الأدوات' },
  { href: '/services/', label: 'الخدمات' },
  { href: '/about/', label: 'عني' },
  { href: '/contact/', label: 'تواصل' },
]

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <span className="hidden font-bold text-lg sm:inline-block">
            محمد العربي
          </span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex" dir="rtl">
          <NavigationMenuList className="gap-1">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                {item.children ? (
                  <>
                    <NavigationMenuTrigger className="h-10 px-4">
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[200px] gap-2 p-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={child.href}
                                className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                {child.label}
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      'inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50',
                      pathname === item.href && 'bg-accent text-accent-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA Button - Desktop */}
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild className="h-11 px-6 rounded-12">
            <Link href="/contact/">استشارة مجانية</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="h-11 w-11">
              <Menu className="h-6 w-6" />
              <span className="sr-only">فتح القائمة</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[350px]" dir="rtl">
            <div className="flex flex-col gap-6 mt-8">
              {/* Mobile Logo */}
              <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <ShoppingCart className="h-6 w-6" />
                </div>
                <span className="font-bold text-xl">محمد العربي</span>
              </Link>

              {/* Mobile Nav Links */}
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <div key={item.href}>
                    <SheetClose asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-3 rounded-lg px-4 py-3.5 text-base font-medium transition-colors hover:bg-accent',
                          pathname === item.href && 'bg-accent text-accent-foreground'
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                    {item.children && (
                      <div className="mr-6 mt-1 flex flex-col gap-1 border-r-2 border-border pr-4">
                        {item.children.map((child) => (
                          <SheetClose key={child.href} asChild>
                            <Link
                              href={child.href}
                              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </SheetClose>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-auto pt-6 border-t">
                <Button asChild className="w-full h-12 rounded-12">
                  <Link href="/contact/" onClick={() => setIsOpen(false)}>
                    احصل على استشارة مجانية
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
