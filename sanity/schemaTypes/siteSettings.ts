import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'إعدادات الموقع',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'اسم الموقع',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'siteDescription',
      title: 'وصف الموقع',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'logo',
      title: 'الشعار',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'defaultOgImage',
      title: 'صورة OpenGraph الافتراضية',
      type: 'image',
      description: 'الصورة التي تظهر عند مشاركة الموقع على وسائل التواصل',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'socialLinks',
      title: 'روابط التواصل الاجتماعي',
      type: 'object',
      fields: [
        { name: 'youtube', title: 'يوتيوب', type: 'url' },
        { name: 'twitter', title: 'تويتر', type: 'url' },
        { name: 'instagram', title: 'انستغرام', type: 'url' },
        { name: 'linkedin', title: 'لينكد إن', type: 'url' },
      ],
    }),
    defineField({
      name: 'contactEmail',
      title: 'البريد الإلكتروني للتواصل',
      type: 'string',
    }),
    defineField({
      name: 'contactPhone',
      title: 'رقم الهاتف',
      type: 'string',
    }),
    defineField({
      name: 'footerLinks',
      title: 'روابط التذييل',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'العنوان', type: 'string' },
            { name: 'url', title: 'الرابط', type: 'string' },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'siteName',
    },
  },
})
