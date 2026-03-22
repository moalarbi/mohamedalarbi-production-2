import { defineField, defineType } from 'sanity'

export const course = defineType({
  name: 'course',
  title: 'دورة تعليمية',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان الدورة',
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
      title: 'وصف الدورة',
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
      name: 'youtubePlaylistUrl',
      title: 'رابط قائمة يوتيوب',
      type: 'url',
      description: 'رابط قائمة تشغيل الدورة على يوتيوب',
    }),
    defineField({
      name: 'lessonsCount',
      title: 'عدد الدروس',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'level',
      title: 'المستوى',
      type: 'string',
      options: {
        list: [
          { title: 'مبتدئ', value: 'beginner' },
          { title: 'متوسط', value: 'intermediate' },
          { title: 'متقدم', value: 'advanced' },
        ],
      },
    }),
    defineField({
      name: 'relatedGuides',
      title: 'أدلة ذات صلة',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'guide' }],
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
      level: 'level',
      media: 'coverImage',
    },
    prepare(selection) {
      const { level } = selection
      const levelMap: Record<string, string> = {
        beginner: 'مبتدئ',
        intermediate: 'متوسط',
        advanced: 'متقدم',
      }
      return {
        ...selection,
        subtitle: level ? `المستوى: ${levelMap[level] || level}` : '',
      }
    },
  },
})
