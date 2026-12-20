// Дані продавця. WayForPay вимагає, щоб вони були на сайті.
// Заміни значення в квадратних дужках на свої реальні дані.
export const SELLER = {
  nameUa: 'ФОП Стефанішин Станіслав Володимирович',
  nameEn: 'Sole Proprietor Stanislav Stefanishyn',
  taxId: '3072118894',
  addressUa: 'Україна, м. Дніпро, вул. В. Мономаха, 8/54',
  addressEn: '8/54 V. Monomakha St., Dnipro, Ukraine',
  phone: '+380 97 817 11 11',
  email: 'hello@santamaryna.com',
}

export const UPDATED = '17.12.2026'

export type Block = { h?: string; p?: string[]; list?: string[] }
export type LegalDoc = { title: string; intro?: string; blocks: Block[] }

const filled = (l: string[]) => l.filter(x => !x.includes('['))

const sellerUa = filled([
  `Продавець: ${SELLER.nameUa}`,
  `РНОКПП: ${SELLER.taxId}`,
  `Адреса: ${SELLER.addressUa}`,
  `Телефон: ${SELLER.phone}`,
  `Email: ${SELLER.email}`,
])
const sellerEn = filled([
  `Seller: ${SELLER.nameEn}`,
  `Tax ID: ${SELLER.taxId}`,
  `Address: ${SELLER.addressEn}`,
  `Phone: ${SELLER.phone}`,
  `Email: ${SELLER.email}`,
])

export const TERMS: Record<'en' | 'ua', LegalDoc> = {
  ua: {
    title: 'Умови використання та публічна оферта',
    intro:
      'Цей документ є публічною офертою. Оформлюючи замовлення та оплачуючи його на сайті santamaryna.com, ви погоджуєтесь з наведеними умовами.',
    blocks: [
      { h: '1. Продавець', list: sellerUa },
      {
        h: '2. Предмет договору',
        p: [
          'Продавець надає послуги зі створення цифрового контенту за допомогою інструментів штучного інтелекту: зображень, відео, рекламних матеріалів, вебсайтів, а також персоналізованих відео-привітань.',
          'Склад, ціна та строки конкретної послуги вказані на сторінці послуги або погоджуються з клієнтом індивідуально.',
        ],
      },
      {
        h: '3. Замовлення та оплата',
        list: [
          'Відео-привітання та персональні листівки оформлюються на сайті та оплачуються онлайн через платіжний сервіс WayForPay.',
          'Інші послуги (проєктні роботи) оплачуються за рахунком після погодження завдання.',
          'Договір вважається укладеним з моменту оплати.',
        ],
      },
      {
        h: '4. Виконання',
        list: [
          'Персональна листівка стає доступною для завантаження одразу після підтвердження оплати, на сторінці замовлення.',
          'Відео-привітання зазвичай готове протягом години, максимум — 24 години з моменту оплати. Посилання на завантаження надсилається на email, вказаний при замовленні.',
          'Строки проєктних робіт погоджуються індивідуально.',
          'Клієнт відповідає за правильність наданих даних (імена, фото, тексти, email).',
        ],
      },
      {
        h: '5. Права на результат',
        p: [
          'Після повної оплати клієнт отримує право використовувати результат в особистих цілях, а для проєктних робіт — і в комерційних, якщо інше не погоджено.',
          'Продавець може показувати виконані роботи у своєму портфоліо, якщо клієнт не попросив цього не робити.',
          'Клієнт гарантує, що має право використовувати фото та матеріали, які надає для замовлення.',
        ],
      },
      {
        h: '6. Заборонений контент',
        p: [
          'Продавець може відмовити у виконанні замовлення, яке порушує закон, права третіх осіб або містить образливий, насильницький чи непристойний контент. У такому разі кошти повертаються повністю.',
        ],
      },
      {
        h: '7. Повернення коштів',
        p: ['Умови повернення описані на сторінці «Оплата та повернення».'],
      },
      {
        h: '8. Інше',
        p: [
          'Відносини сторін регулюються законодавством України. Продавець може змінювати ці умови; нова редакція діє з моменту публікації на сайті.',
        ],
      },
    ],
  },
  en: {
    title: 'Terms of Service & Public Offer',
    intro:
      'This document is a public offer. By placing and paying for an order on santamaryna.com you accept these terms.',
    blocks: [
      { h: '1. Seller', list: sellerEn },
      {
        h: '2. Subject',
        p: [
          'The Seller creates digital content using artificial intelligence tools: images, videos, ad materials, websites, and personalized video greetings.',
          'The scope, price and timing of each service are stated on its page or agreed with the client individually.',
        ],
      },
      {
        h: '3. Orders & payment',
        list: [
          'Video greetings and personalized cards are ordered on the website and paid online via WayForPay.',
          'Other (project) services are paid by invoice after the brief is agreed.',
          'The agreement is concluded at the moment of payment.',
        ],
      },
      {
        h: '4. Delivery',
        list: [
          'A personalized card is available for download right after the payment is confirmed, on the order page.',
          'A video greeting is usually ready within an hour, and no later than 24 hours after payment. A download link is sent to the email given at checkout.',
          'Project timelines are agreed individually.',
          'The client is responsible for the accuracy of the data provided (names, photos, texts, email).',
        ],
      },
      {
        h: '5. Rights to the result',
        p: [
          'After full payment the client may use the result for personal purposes, and for project work also for commercial purposes unless agreed otherwise.',
          'The Seller may show completed work in the portfolio unless the client asks otherwise.',
          'The client confirms they have the right to use any photos and materials they provide.',
        ],
      },
      {
        h: '6. Prohibited content',
        p: [
          'The Seller may refuse an order that breaks the law, infringes third-party rights, or contains offensive, violent or obscene content. In that case the payment is refunded in full.',
        ],
      },
      { h: '7. Refunds', p: ['Refund terms are described on the Payment & Refund Policy page.'] },
      {
        h: '8. Other',
        p: [
          'These terms are governed by the laws of Ukraine. The Seller may update them; the new version applies from the moment it is published on the website.',
        ],
      },
    ],
  },
}

export const PRIVACY: Record<'en' | 'ua', LegalDoc> = {
  ua: {
    title: 'Політика конфіденційності',
    blocks: [
      { h: 'Хто обробляє дані', list: sellerUa },
      {
        h: 'Які дані ми збираємо',
        list: [
          'Ім’я та email — з форми контактів, при замовленні та при завантаженні безкоштовної листівки.',
          'Дані для персоналізації: імена, фото, тексти побажань.',
          'Дані про оплату обробляє WayForPay. Ми не отримуємо і не зберігаємо дані вашої картки.',
        ],
      },
      {
        h: 'Навіщо',
        list: [
          'Щоб виконати замовлення і надіслати результат.',
          'Щоб відповісти на ваше звернення.',
          'Щоб надсилати ідеї подарунків і пропозиції — лише якщо ви на це погодились. Відписатися можна будь-коли, написавши нам.',
          'Ми не продаємо і не передаємо ваші дані третім особам, крім сервісів, потрібних для виконання замовлення (оплата, хостинг, email).',
        ],
      },
      {
        h: 'Як довго зберігаємо',
        p: [
          'Фото та матеріали для відео-привітань видаляються протягом 30 днів після виконання замовлення. Листування зберігається, поки воно потрібне для співпраці.',
        ],
      },
      {
        h: 'Ваші права',
        p: [
          `Ви можете попросити показати, виправити або видалити ваші дані, написавши на ${SELLER.email}.`,
        ],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    blocks: [
      { h: 'Data controller', list: sellerEn },
      {
        h: 'What we collect',
        list: [
          'Name and email — from the contact form, orders and free card downloads.',
          'Personalization data: names, photos, greeting texts.',
          'Payment data is processed by WayForPay. We never receive or store your card details.',
        ],
      },
      {
        h: 'Why',
        list: [
          'To fulfil your order and deliver the result.',
          'To reply to your message.',
          'To send gift ideas and offers — only if you agreed. You can unsubscribe anytime by writing to us.',
          'We do not sell or share your data with third parties, except services needed to fulfil the order (payments, hosting, email).',
        ],
      },
      {
        h: 'How long we keep it',
        p: [
          'Photos and materials for video greetings are deleted within 30 days after the order is completed. Correspondence is kept as long as needed for our work together.',
        ],
      },
      {
        h: 'Your rights',
        p: [`You can ask to see, correct or delete your data by writing to ${SELLER.email}.`],
      },
    ],
  },
}

export const PAYMENT: Record<'en' | 'ua', LegalDoc> = {
  ua: {
    title: 'Оплата та повернення',
    blocks: [
      {
        h: 'Способи оплати',
        list: [
          'Онлайн-оплата через WayForPay: картки Visa та Mastercard, Apple Pay, Google Pay.',
          'Для проєктних робіт — оплата за рахунком на рахунок ФОП.',
          'Оплата проходить на захищеній сторінці WayForPay. Дані картки не передаються нам.',
        ],
      },
      {
        h: 'Отримання результату',
        p: [
          'Послуги цифрові, фізична доставка відсутня. Персональна листівка доступна для завантаження одразу після оплати на сторінці замовлення (посилання діє 30 днів). Відео-привітання надходить на email у вигляді посилання для завантаження — зазвичай протягом години, не пізніше ніж за 24 години.',
        ],
      },
      {
        h: 'Повернення коштів',
        list: [
          'Повне повернення, якщо замовлення не виконано протягом 24 годин або ми відмовились його виконувати.',
          'Якщо листівка не відкривається або не завантажується після оплати — напишіть нам, і ми надішлемо її вручну або повернемо кошти.',
          'Якщо у готовому відео є технічна помилка або помилка з нашої вини (неправильне ім’я тощо) — безкоштовно переробимо, а якщо це неможливо, повернемо кошти.',
          'Після отримання якісно виконаного персоналізованого відео чи листівки кошти не повертаються, оскільки вони створені індивідуально для вас. Текст листівки ви бачите і перевіряєте до оплати.',
          'Щоб подати запит, напишіть на email нижче протягом 14 днів з моменту оплати, вказавши номер замовлення.',
          'Кошти повертаються на ту саму картку протягом 3–10 банківських днів.',
        ],
      },
      { h: 'Контакти', list: sellerUa },
    ],
  },
  en: {
    title: 'Payment & Refund Policy',
    blocks: [
      {
        h: 'Payment methods',
        list: [
          'Online payment via WayForPay: Visa and Mastercard, Apple Pay, Google Pay.',
          'Project work is paid by invoice.',
          'Payment happens on a secure WayForPay page. Your card details are never shared with us.',
        ],
      },
      {
        h: 'Delivery',
        p: [
          'All services are digital; nothing is shipped. A personalized card is available for download right after payment on the order page (the link works for 30 days). A video greeting arrives by email as a download link — usually within an hour, and no later than 24 hours.',
        ],
      },
      {
        h: 'Refunds',
        list: [
          'Full refund if the order is not delivered within 24 hours or we decline it.',
          'If a card does not open or download after payment, write to us and we will send it manually or refund you.',
          'If the finished video has a technical defect or an error on our side (wrong name etc.), we redo it for free, or refund if that is not possible.',
          'Once a correctly made personalized video or card has been delivered, it cannot be refunded, as it was created individually for you. You see and check the card text before paying.',
          'To request a refund, email us within 14 days of payment and include your order number.',
          'Refunds go back to the same card within 3–10 banking days.',
        ],
      },
      { h: 'Contacts', list: sellerEn },
    ],
  },
}

export const FAQ: Record<'en' | 'ua', { q: string; a: string }[]> = {
  ua: [
    { q: 'Що робить студія SantaMaryna?', a: 'AI-візуали та відео для брендів, рекламні кампанії, сайти, таргет і SEO, а також персоналізовані відео-привітання.' },
    { q: 'Як отримати листівку після оплати?', a: 'Одразу після оплати відкриється сторінка з вашою листівкою та кнопкою «Завантажити». Збережіть сторінку — посилання працює 30 днів.' },
    { q: 'Як швидко буде готове відео-привітання?', a: 'Зазвичай протягом години після оплати, максимум — 24 години. Посилання прийде на ваш email.' },
    { q: 'Які фото завантажувати?', a: 'Чіткі фото обличчя при доброму освітленні, без сильних фільтрів. Одне-три фото цілком достатньо.' },
    { q: 'Як оплатити?', a: 'Через WayForPay — карткою, Apple Pay або Google Pay. Для проєктів — за рахунком.' },
    { q: 'Чи можна повернути кошти?', a: 'Так, якщо ми не виконали замовлення вчасно або допустили помилку. Деталі — на сторінці «Оплата та повернення».' },
    { q: 'Скільки коштує проєкт для бізнесу?', a: 'Орієнтовні ціни є на сторінці «Послуги». Точну вартість назвемо після короткого брифу — напишіть нам через форму контактів.' },
    { q: 'Чи можу я використовувати результат у рекламі?', a: 'Так, для проєктних робіт комерційне використання включене, якщо не домовлено інакше.' },
  ],
  en: [
    { q: 'What does SantaMaryna do?', a: 'AI visuals and video for brands, ad campaigns, websites, targeting and SEO — plus personalized video greetings.' },
    { q: 'How do I get my card after payment?', a: 'Right after payment you’ll see a page with your card and a Download button. Save the page — the link works for 30 days.' },
    { q: 'How fast is a video greeting ready?', a: 'Usually within an hour after payment, and no later than 24 hours. The link arrives by email.' },
    { q: 'Which photos should I upload?', a: 'Clear, well-lit face photos without heavy filters. One to three photos are enough.' },
    { q: 'How do I pay?', a: 'Via WayForPay — card, Apple Pay or Google Pay. Projects are paid by invoice.' },
    { q: 'Can I get a refund?', a: 'Yes, if we miss the deadline or make a mistake. See the Payment & Refund Policy for details.' },
    { q: 'How much does a business project cost?', a: 'Starting prices are on the Services page. We quote exactly after a short brief — just send us a message.' },
    { q: 'Can I use the result in ads?', a: 'Yes — commercial use is included for project work unless agreed otherwise.' },
  ],
}
