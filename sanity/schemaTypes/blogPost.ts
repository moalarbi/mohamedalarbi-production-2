import { defineField, defineType } from 'sanity'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'مقال المدونة',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'العنوان',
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
      name: 'excerpt',
      title: 'الملخص',
      type: 'text',
      rows: 3,
      description: 'ملخص قصير يظهر في قائمة المقالات',
    }),
    defineField({
      name: 'coverImage',
      title: 'صورة الغلاف',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'body',
      title: 'المحتوى',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } },
      ],
    }),
    defineField({
      name: 'category',
      title: 'التصنيف',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'author',
      title: 'الكاتب',
      type: 'reference',
      to: [{ type: 'author' }],
    }),
    defineField({
      name: 'faq',
      title: 'الأسئلة الشائعة',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', title: 'السؤال', type: 'string' },
            { name: 'answer', title: 'الإجابة', type: 'text', rows: 3 },
          ],
        },
      ],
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
      name: 'publishedAt',
      title: 'تاريخ النشر',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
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
      author: 'author.name',
      media: 'coverImage',
    },
    prepare(selection) {
      const { author } = selection
      return {
        ...selection,
        subtitle: author ? `بواسطة ${author}` : '',
      }
    },
  },
})
