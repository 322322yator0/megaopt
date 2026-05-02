import Link from 'next/link';

export const metadata = {
  title: 'О компании',
  description:
    'МегаОпт — торгово-производственная компания с 2001 года. Электронные компоненты, паяльное оборудование и инструменты от производителя.'
};

export default function AboutPage() {
  return (
    <div className="container-x py-10 max-w-4xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">О компании</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        О компании МегаОпт
      </h1>
      <p className="text-lg text-muted-500 leading-relaxed mb-12 max-w-2xl">
        Торгово-производственная компания. Работаем с радиолюбителями, частными мастерами,
        сервисными центрами и крупным B2B с 2001 года.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
        {[
          { num: '2001', label: 'Год основания' },
          { num: '5000+', label: 'Позиций в наличии' },
          { num: '35+', label: 'Брендов-партнёров' },
          { num: '6', label: 'Точек по РФ' }
        ].map((s) => (
          <div key={s.label} className="surface-card p-5">
            <div className="text-3xl font-extrabold text-copper num tracking-tight">
              {s.num}
            </div>
            <div className="text-xs text-muted-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="prose prose-sm max-w-none text-muted-500">
        <h2 className="text-xl font-bold text-ink mb-3 mt-8">Чем мы занимаемся</h2>
        <p className="leading-relaxed mb-4">
          МегаОпт — это торгово-производственная компания, которая занимается продажей
          радиодеталей, электронных компонентов и паяльного оборудования. Помимо продажи
          мы развиваем собственное производство под торговой маркой ELEMENT — это паяльные
          станции, фены и лабораторные блоки питания.
        </p>

        <h2 className="text-xl font-bold text-ink mb-3 mt-8">Наша продукция</h2>
        <p className="leading-relaxed mb-4">
          В каталоге представлены инструменты от ведущих производителей: LUKEY, YAXUN,
          Zhongdi, Pro&apos;sKit, JM, GOOT, DAYREX, MASTECH, MASTERS, BAKU и других.
          Полный ассортимент включает запчасти для смартфонов, измерительные приборы,
          инструменты и расходные материалы.
        </p>

        <h2 className="text-xl font-bold text-ink mb-3 mt-8">Где нас найти</h2>
        <p className="leading-relaxed mb-4">
          Главный офис и оптовый склад находится в Москве на ул. Электродная, 10
          (метро Шоссе Энтузиастов). Дополнительные точки продаж работают в Белгороде и
          Чебоксарах. Доставка осуществляется по всей России через СДЭК, Boxberry, ПЭК
          и EMS.
        </p>

        <h2 className="text-xl font-bold text-ink mb-3 mt-8">Дополнительно</h2>
        <ul className="space-y-2 list-disc pl-5 leading-relaxed mb-4">
          <li>Сервисный центр по ремонту мобильных телефонов</li>
          <li>Курсы обучения мастеров по ремонту мобильных устройств и ноутбуков</li>
          <li>Индивидуальные условия для оптовиков и сервисных центров</li>
          <li>Гарантия 12 месяцев на продукцию ELEMENT и фирменные бренды</li>
        </ul>
      </div>
    </div>
  );
}
