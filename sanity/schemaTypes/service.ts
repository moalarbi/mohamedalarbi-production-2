import { defineField, defineType } from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'خدمة',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان الخدمة',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'الرابط',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'وصف مختصر',
      type: 'text',
      rows: 2,
      description: 'يظهر في بطاقات الخدمات',
    }),
    defineField({
      name: 'fullDescription',
      title: 'وصف كامل',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'الوصف التفصيلي في صفحة الخدمة',
    }),
    defineField({
      name: 'features',
      title: 'مميزات الخدمة',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'الميزة', type: 'string' },
            { name: 'description', title: 'الوصف', type: 'text', rows: 2 },
          ],
        },
      ],
    }),
    defineField({
      name: 'results',
      title: 'النتائج المتوقعة',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'قائمة بالنتائج التي سيحصل عليها العميل',
    }),
    defineField({
      name: 'ctaText',
      title: 'نص زر الدعوة',
      type: 'string',
      initialValue: 'اطلب الخدمة',
    }),
    defineField({
      name: 'ctaLink',
      title: 'رابط زر الدعوة',
      type: 'string',
      initialValue: '/contact/',
    }),
    // SEO Fields
    defineField({
      name: 'metaTitle',
      title: 'عنوان SEO',
      type: 'string',
      description: 'عنوان الصفحة لمحركات البحث (اختياري)',
    }),
    defineField({
      name: 'metaDescription',
      title: 'وصف SEO',
      type: 'text',
      rows: 2,
      description: 'وصف الصفحة لمحركات البحث (اختياري)',
    }),
    defineField({
      name: 'ogImage',
      title: 'صورة OpenGraph',
      type: 'image',
      description: 'صورة المشاركة على وسائل التواصل',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'featured',
      title: 'مميز',
      type: 'boolean',
      initialValue: false,
      description: 'عرض في القسم المميز',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      shortDescription: 'shortDescription',
    },
    prepare(selection) {
      return {
        ...selection,
        subtitle: selection.shortDescription?.slice(0, 50) + '...' || '',
      }
    },
  },
})
