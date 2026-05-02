import Link from 'next/link';

export const metadata = {
  title: 'Оптовикам',
  description:
    'Оптовые поставки паяльного оборудования и электронных компонентов. Скидки от объёма, отсрочка платежа, прямые поставки от производителя.'
};

const BENEFITS = [
  {
    title: 'Скидки от объёма',
    desc: 'Прогрессивная система скидок: чем больше заказ — тем выгоднее цена. Индивидуальные условия для постоянных партнёров.'
  },
  {
    title: 'Прямые поставки',
    desc: 'Линейка ELEMENT — собственное производство. Прямой импорт LUKEY, GOOT, Pro\u2019sKit, Yaxun, Zhongdi. Без посредников.'
  },
  {
    title: 'Отсрочка платежа',
    desc: 'Для постоянных клиентов с положительной историей предоставляем отсрочку 14–30 дней.'
  },
  {
    title: 'Документы',
    desc: 'Полный пакет: счёт, накладная ТОРГ-12, счёт-фактура, УПД. Работаем с НДС и без НДС.'
  },
  {
    title: 'Резерв на складе',
    desc: 'Резервируем товар под ваш график поставок. Согласованные складские остатки для постоянных клиентов.'
  },
  {
    title: 'Транспортная доставка',
    desc: 'СДЭК, ПЭК, Деловые Линии. Отгрузка в день оплаты. Доставка до терминала или адреса в любой город России.'
  }
];

const FOR_WHOM = [
  'Сервисные центры по ремонту телефонов и электроники',
  'Радиотехнические магазины и интернет-магазины',
  'Учебные заведения и лаборатории',
  'Производственные и сборочные предприятия',
  'Маркетплейсы и торговые сети'
];

export default function WholesalePage() {
  return (
    <div className="container-x py-10 max-w-5xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Оптовикам</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        Оптовые поставки
      </h1>
      <p className="text-lg text-muted-500 leading-relaxed mb-10 max-w-2xl">
        Поставляем паяльное оборудование, электронные компоненты и инструменты оптом по
        всей России с 2001 года. Своё производство, прямой импорт, выгодные условия.
      </p>

      <h2 className="text-2xl font-bold text-ink mb-5">Преимущества работы с нами</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-12">
        {BENEFITS.map((b) => (
          <div key={b.title} className="surface-card p-5">
            <h3 className="text-base font-bold text-ink mb-2">{b.title}</h3>
            <p className="text-sm text-muted-500 leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-ink mb-5">Кому подходит</h2>
      <div className="surface-card p-6 mb-12">
        <ul className="space-y-3 text-sm text-ink">
          {FOR_WHOM.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-copper mt-2 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-ink text-white rounded-2xl p-8 lg:p-10">
        <div className="text-[10px] text-copper font-bold tracking-[0.15em] uppercase mb-3">
          Как начать сотрудничество
        </div>
        <h3 className="text-xl lg:text-2xl font-bold leading-tight mb-4">
          Напишите нам — пришлём прайс и обсудим условия
        </h3>
        <p className="text-sm text-cream-400/80 leading-relaxed mb-6 max-w-xl">
          Расскажите о вашем бизнесе и планируемом объёме закупок. Менеджер подготовит
          индивидуальное предложение и пришлёт оптовый прайс-лист.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="tel:+74956727198" className="btn btn-primary">
            +7 (495) 672-71-98
          </a>
          <a href="mailto:zakaz@megaopt.ru" className="btn btn-secondary">
            zakaz@megaopt.ru
          </a>
        </div>
      </div>
    </div>
  );
}
