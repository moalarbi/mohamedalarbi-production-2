import { defineField, defineType } from 'sanity'

export const tool = defineType({
  name: 'tool',
  title: 'أداة',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'اسم الأداة',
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
      title: 'الوصف',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'icon',
      title: 'الأيقونة',
      type: 'string',
      description: 'اسم أيقونة من Lucide (مثال: Sparkles, Calculator)',
    }),
    defineField({
      name: 'body',
      title: 'محتوى الأداة',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'شرح تفصيلي للأداة وكيفية استخدامها',
    }),
    defineField({
      name: 'toolType',
      title: 'نوع الأداة',
      type: 'string',
      options: {
        list: [
          { title: 'مولد', value: 'generator' },
          { title: 'قالب', value: 'template' },
          { title: 'قائمة', value: 'checklist' },
          { title: 'إطار عمل', value: 'framework' },
        ],
      },
    }),
    defineField({
      name: 'externalUrl',
      title: 'رابط خارجي',
      type: 'url',
      description: 'رابط خارجي إذا كانت الأداة على موقع آخر',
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
      toolType: 'toolType',
    },
    prepare(selection) {
      const { toolType } = selection
      const typeMap: Record<string, string> = {
        generator: 'مولد',
        template: 'قالب',
        checklist: 'قائمة',
        framework: 'إطار عمل',
      }
      return {
        ...selection,
        subtitle: toolType ? typeMap[toolType] || toolType : '',
      }
    },
  },
})
