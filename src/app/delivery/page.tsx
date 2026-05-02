import Link from 'next/link';

export const metadata = {
  title: 'Доставка и оплата',
  description:
    'Доставка по всей России: СДЭК, Boxberry, ПЭК, EMS. Самовывоз из Москвы, Белгорода и Чебоксар. Оплата картой, наличными или по счёту.'
};

const DELIVERY_OPTIONS = [
  {
    title: 'Самовывоз из Москвы',
    desc: 'Бесплатно. Москва, ул. Электродная, 10. Пн–Чт 10:00–19:00, Пт до 18:00. Заказ обычно готов в течение 1–2 часов.',
    badge: 'Бесплатно'
  },
  {
    title: 'Самовывоз — Белгород, Чебоксары',
    desc: 'Бесплатно. Адреса представительств уточняйте у менеджера по телефону +7 (495) 672-71-98.',
    badge: 'Бесплатно'
  },
  {
    title: 'СДЭК',
    desc: 'Доставка до пункта выдачи или курьером по всей России. Срок 2–7 рабочих дней. Стоимость рассчитывается по тарифам СДЭК.',
    badge: '2–7 дней'
  },
  {
    title: 'Boxberry',
    desc: 'Пункты выдачи по всей России. Срок 3–8 рабочих дней. Подходит для небольших посылок.',
    badge: '3–8 дней'
  },
  {
    title: 'ПЭК',
    desc: 'Транспортная компания для крупных и оптовых заказов. Доставка до терминала или адреса. Срок 3–10 рабочих дней.',
    badge: 'Опт'
  },
  {
    title: 'EMS Почта России',
    desc: 'Курьерская доставка Почты России. Срок 3–10 рабочих дней. Доставка до двери.',
    badge: '3–10 дней'
  }
];

const PAYMENT_OPTIONS = [
  {
    title: 'Банковской картой',
    desc: 'Visa, MasterCard, МИР. Оплата на сайте или при получении в офисе.'
  },
  {
    title: 'Наличными',
    desc: 'При самовывозе из офиса в Москве или при получении курьерской доставки.'
  },
  {
    title: 'Безналичный расчёт',
    desc: 'Для юридических лиц и ИП — оплата по счёту с НДС. Документы выдаются по факту отгрузки.'
  },
  {
    title: 'СБП (Система быстрых платежей)',
    desc: 'Оплата по QR-коду через любой банк. Без комиссии для покупателя.'
  }
];

export default function DeliveryPage() {
  return (
    <div className="container-x py-10 max-w-5xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Доставка и оплата</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        Доставка и оплата
      </h1>
      <p className="text-lg text-muted-500 leading-relaxed mb-10 max-w-2xl">
        Доставляем по всей России. Самовывоз из Москвы, Белгорода и Чебоксар — бесплатно.
      </p>

      <h2 className="text-2xl font-bold text-ink mb-5">Способы доставки</h2>
      <div className="grid md:grid-cols-2 gap-3 mb-12">
        {DELIVERY_OPTIONS.map((opt) => (
          <div key={opt.title} className="surface-card p-5">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-base font-bold text-ink">{opt.title}</h3>
              <span className="badge badge-hit shrink-0">{opt.badge}</span>
            </div>
            <p className="text-sm text-muted-500 leading-relaxed">{opt.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-ink mb-5">Способы оплаты</h2>
      <div className="grid md:grid-cols-2 gap-3 mb-12">
        {PAYMENT_OPTIONS.map((opt) => (
          <div key={opt.title} className="surface-card p-5">
            <h3 className="text-base font-bold text-ink mb-2">{opt.title}</h3>
            <p className="text-sm text-muted-500 leading-relaxed">{opt.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-ink text-white rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-2">Остались вопросы?</h3>
        <p className="text-sm text-cream-400/80 mb-5">
          Менеджер расскажет о сроках, тарифах и поможет выбрать лучший способ.
        </p>
        <a href="tel:+74956727198" className="btn btn-primary">
          +7 (495) 672-71-98
        </a>
      </div>
    </div>
  );
}
