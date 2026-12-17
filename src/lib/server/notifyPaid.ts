import { CardOrder } from './orders'
import { escHtml, notifyTelegram } from './telegram'

export function notifyPaid(order: CardOrder) {
  return notifyTelegram(
    `💌 <b>Оплачено листівку</b>\n\n` +
      `<b>Замовлення:</b> ${escHtml(order.orderReference)}\n` +
      `<b>Сума:</b> ${order.amount} ${escHtml(order.currency)}\n` +
      `<b>Email:</b> ${escHtml(order.email)}\n` +
      `<b>Кому:</b> ${escHtml(order.card.to)} · дизайн ${escHtml(order.card.design)}`,
  )
}
