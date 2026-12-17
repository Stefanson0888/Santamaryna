import { defineField, defineType } from 'sanity'

// Замовлення листівок. Створюються сайтом автоматично, вручну їх додавати не треба.
export default defineType({
  name: 'cardOrder',
  title: 'Замовлення листівок',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({ name: 'orderReference', title: 'Номер замовлення', type: 'string' }),
    defineField({
      name: 'status',
      title: 'Статус',
      type: 'string',
      options: { list: [
        { title: 'Очікує оплати', value: 'pending' },
        { title: 'Оплачено', value: 'paid' },
        { title: 'Не оплачено', value: 'declined' },
        { title: 'Повернено', value: 'refunded' },
      ] },
    }),
    defineField({ name: 'email', title: 'Email клієнта', type: 'string' }),
    defineField({ name: 'amount', title: 'Сума', type: 'number' }),
    defineField({ name: 'currency', title: 'Валюта', type: 'string' }),
    defineField({ name: 'createdAt', title: 'Створено', type: 'datetime' }),
    defineField({ name: 'paidAt', title: 'Оплачено', type: 'datetime' }),
    defineField({
      name: 'card',
      title: 'Листівка',
      type: 'object',
      fields: [
        { name: 'design', title: 'Дизайн', type: 'string' },
        { name: 'lang', title: 'Мова', type: 'string' },
        { name: 'to', title: 'Звертання', type: 'string' },
        { name: 'wish', title: 'Побажання', type: 'text' },
        { name: 'from', title: 'Підпис', type: 'string' },
      ],
    }),
    defineField({ name: 'invoiceUrl', title: 'Посилання на оплату', type: 'url' }),
    defineField({ name: 'photo', title: 'Фото (дані)', type: 'text', hidden: true }),
  ],
  orderings: [{ title: 'Нові спочатку', name: 'newest', by: [{ field: 'createdAt', direction: 'desc' }] }],
  preview: {
    select: { ref: 'orderReference', status: 'status', to: 'card.to', amount: 'amount' },
    prepare: ({ ref, status, to, amount }) => ({
      title: `${to || '—'} · ${amount ?? ''} ₴`,
      subtitle: `${status === 'paid' ? '✅ Оплачено' : status === 'pending' ? '⏳ Очікує' : status === 'refunded' ? '↩️ Повернено' : '✖️ Не оплачено'} · ${ref}`,
    }),
  },
})
