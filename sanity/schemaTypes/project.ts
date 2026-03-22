import { defineField, defineType } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'مشروع',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان المشروع',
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
      name: 'description',
      title: 'وصف المشروع',
      type: 'text',
      rows: 3,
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
      name: 'gallery',
      title: 'معرض الصور',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: 'platform',
      title: 'المنصة',
      type: 'string',
      options: {
        list: [
          { title: 'سلة', value: 'salla' },
          { title: 'Shopify', value: 'shopify' },
          { title: 'WooCommerce', value: 'woocommerce' },
          { title: 'Magento', value: 'magento' },
          { title: 'أخرى', value: 'other' },
        ],
      },
    }),
    defineField({
      name: 'challenge',
      title: 'التحدي',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'ما كان التحدي الذي واجه العميل؟',
    }),
    defineField({
      name: 'solution',
      title: 'الحل',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'ما هو الحل الذي قدمته؟',
    }),
    defineField({
      name: 'result',
      title: 'النتيجة',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'ما هي النتائج التي تحققت؟',
    }),
    defineField({
      name: 'projectUrl',
      title: 'رابط المشروع',
      type: 'url',
      description: 'رابط المتجر المباشر',
    }),
    defineField({
      name: 'isActive',
      title: 'نشط',
      type: 'boolean',
      initialValue: true,
      description: 'هل المشروع لا يزال نشطاً؟',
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
      platform: 'platform',
      media: 'coverImage',
    },
    prepare(selection) {
      const { platform } = selection
      const platformMap: Record<string, string> = {
        salla: 'سلة',
        shopify: 'Shopify',
        woocommerce: 'WooCommerce',
        magento: 'Magento',
        other: 'أخرى',
      }
      return {
        ...selection,
        subtitle: platform ? `المنصة: ${platformMap[platform] || platform}` : '',
      }
    },
  },
})
