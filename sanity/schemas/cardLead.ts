import { defineField, defineType } from 'sanity'

// Хто завантажив безкоштовну листівку. Створюється сайтом автоматично.
export default defineType({
  name: 'cardLead',
  title: 'Листівки: контакти',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'marketing', title: 'Погодився на розсилку', type: 'boolean' }),
    defineField({ name: 'design', title: 'Дизайн', type: 'string' }),
    defineField({ name: 'lang', title: 'Мова', type: 'string' }),
    defineField({ name: 'createdAt', title: 'Дата', type: 'datetime' }),
  ],
  orderings: [{ title: 'Нові спочатку', name: 'newest', by: [{ field: 'createdAt', direction: 'desc' }] }],
  preview: {
    select: { email: 'email', marketing: 'marketing', createdAt: 'createdAt' },
    prepare: ({ email, marketing, createdAt }) => ({
      title: email,
      subtitle: `${marketing ? '✉️ розсилка: так' : 'розсилка: ні'} · ${createdAt ? new Date(createdAt).toLocaleDateString('uk-UA') : ''}`,
    }),
  },
})
