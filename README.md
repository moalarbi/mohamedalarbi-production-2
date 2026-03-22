# Mohamed Alarbi - Ecommerce Authority Platform

دليلك الشامل لبناء ونمو المتاجر الإلكترونية في السعودية

## Overview

This is a complete Next.js 14 project for Mohamed Alarbi's Ecommerce Authority Platform - an Arabic-language educational website about ecommerce in Saudi Arabia.

## Features

- **Complete Website Structure**: 12+ pages with full navigation
- **SEO Optimized**: Sitemap, robots.txt, metadata, OpenGraph, structured data
- **Arabic RTL Support**: Full right-to-left layout with IBM Plex Sans Arabic font
- **Mobile-First Design**: Responsive design optimized for mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Fast Performance**: Static export for optimal loading speeds

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui (40+ components)
- **Icons**: Lucide React
- **Font**: IBM Plex Sans Arabic

## Project Structure

```
app/
├── (pages)/
│   ├── about/           # About page
│   ├── blog/            # Blog listing and posts
│   ├── case-studies/    # Success stories
│   ├── contact/         # Contact page
│   ├── courses/         # YouTube courses
│   ├── guides/          # Comprehensive guides
│   ├── projects/        # Portfolio showcase
│   ├── services/        # Services offerings
│   ├── start-ecommerce/ # Beginner guide
│   ├── store-analysis/  # Store analysis
│   └── tools/           # Free tools
├── components/
│   ├── sections/        # Page sections (Hero, Guides, etc.)
│   ├── ui/              # shadcn/ui components
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Site footer
│   └── StructuredData.tsx # SEO schemas
├── lib/
│   └── utils.ts         # Utility functions
├── globals.css          # Global styles
├── layout.tsx           # Root layout with SEO
├── page.tsx             # Homepage
├── sitemap.ts           # Sitemap generator
├── robots.ts            # Robots.txt generator
├── loading.tsx          # Loading state
└── not-found.tsx        # 404 page
```

## Pages

1. **Home** (`/`) - Hero, Authority intro, Guides, Articles, Tools, Courses, Services, CTA
2. **Start Ecommerce** (`/start-ecommerce/`) - Beginner guide with step-by-step instructions
3. **Blog** (`/blog/`) - Articles with categories and search
4. **Guides** (`/guides/`) - Comprehensive pillar content (3000+ words)
5. **Courses** (`/courses/`) - YouTube course listings
6. **Tools** (`/tools/`) - Free ecommerce tools and templates
7. **Store Analysis** (`/store-analysis/`) - Store case studies
8. **Case Studies** (`/case-studies/`) - Success stories
9. **Services** (`/services/`) - Consulting services
10. **Projects** (`/projects/`) - Portfolio showcase
11. **About** (`/about/`) - Personal story and expertise
12. **Contact** (`/contact/`) - Contact form and info

## SEO Features

- ✅ Sitemap.xml (auto-generated)
- ✅ Robots.txt (auto-generated)
- ✅ Canonical URLs
- ✅ OpenGraph tags
- ✅ Twitter Cards
- ✅ Structured Data (Organization, Article, FAQ, Breadcrumb, Course, WebSite)
- ✅ Arabic language metadata
- ✅ RTL support

## Design System

### Colors
- **Primary**: Dark Green (#14532d)
- **Background**: White
- **Secondary**: Soft gray
- **Accent**: Muted colors for highlights

### Typography
- **Font**: IBM Plex Sans Arabic
- **Direction**: RTL (Right-to-Left)

### Components
- Border radius: 12px - 16px
- Soft shadows for cards
- Smooth transitions and hover effects

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

The static files will be generated in the `dist` folder.

### Deployment

This project is configured for static export and can be deployed to any static hosting service like Vercel, Netlify, or GitHub Pages.

## Customization

### Update Site Information

Edit `app/layout.tsx` to update:
- Site title and description
- OpenGraph metadata
- Social media links
- Google verification code

### Update Colors

Edit `tailwind.config.js` to customize the color palette.

### Add New Pages

1. Create a new folder in `app/`
2. Add `page.tsx` with your content
3. Update the sitemap if needed

## License

MIT License - feel free to use this project as a template for your own ecommerce education platform.

---

**Author**: Mohamed Alarbi  
**Website**: https://mohamedalarbi.com  
**Language**: Arabic (العربية)
