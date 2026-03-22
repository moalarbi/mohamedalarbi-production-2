import { defineField, defineType } from 'sanity'

export const homepage = defineType({
  name: 'homepage',
  title: 'الصفحة الرئيسية',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'عنوان القسم الرئيسي',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroDescription',
      title: 'وصف القسم الرئيسي',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'primaryCTA',
      title: 'نص الزر الرئيسي',
      type: 'string',
    }),
    defineField({
      name: 'primaryCTALink',
      title: 'رابط الزر الرئيسي',
      type: 'string',
    }),
    defineField({
      name: 'secondaryCTA',
      title: 'نص الزر الثانوي',
      type: 'string',
    }),
    defineField({
      name: 'secondaryCTALink',
      title: 'رابط الزر الثانوي',
      type: 'string',
    }),
    defineField({
      name: 'featuredArticles',
      title: 'المقالات المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'blogPost' }],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'featuredGuides',
      title: 'الأدلة المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'guide' }],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'featuredCourses',
      title: 'الدورات المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'course' }],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'featuredTools',
      title: 'الأدوات المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'tool' }],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'featuredProjects',
      title: 'المشاريع المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'project' }],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'featuredServices',
      title: 'الخدمات المميزة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
  ],
  preview: {
    select: {
      title: 'heroTitle',
    },
    prepare() {
      return {
        title: 'الصفحة الرئيسية',
      }
    },
  },
})
