import Link from 'next/link';
import {
  ArrowRightIcon,
  PhoneIcon,
  CheckIcon,
  FactoryIcon,
  CurrencyRubIcon,
  ShieldCheckIcon,
  TruckIcon
} from '@phosphor-icons/react/dist/ssr';
import {
  getRootCategories,
  getBestsellers,
  getNewProducts
} from '@/lib/queries';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ProductCard } from '@/components/ProductCard';

export const revalidate = 60;

const ADVANTAGES = [
  {
    icon: FactoryIcon,
    title: 'Собственное производство',
    text: 'Линейка ELEMENT разрабатывается и собирается у нас. Без посредников.'
  },
  {
    icon: CurrencyRubIcon,
    title: 'Цены от производителя',
    text: 'Прямой импорт и собственная сборка. Скидки оптовикам и сервисным центрам.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Гарантия качества',
    text: 'Гарантия 12 месяцев на ELEMENT и фирменные бренды. Сертификаты по запросу.'
  },
  {
    icon: TruckIcon,
    title: 'Доставка по России',
    text: 'СДЭК, Boxberry, ПЭК, EMS. Самовывоз из Москвы, Белгорода и Чебоксар.'
  }
];

export default async function HomePage() {
  const [categories, bestsellers, newProducts] = await Promise.all([
    getRootCategories(),
    getBestsellers(8),
    getNewProducts(4)
  ]);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-cream to-cream-200 border-b border-cream-400">
        <div className="container-x py-12 lg:py-20 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white border border-cream-400 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-forest" />
              Работаем с 2001 года · 24 года на рынке
            </div>
            <h1 className="text-display font-extrabold text-ink mb-5">
              Электронные компоненты <br className="hidden md:block" />
              и&nbsp;<em className="not-italic text-copper">паяльное оборудование</em>{' '}
              <br className="hidden md:block" />
              от&nbsp;производителя
            </h1>
            <p className="text-base text-muted-500 mb-8 max-w-lg leading-relaxed">
              Торгово-производственная компания МЕГАОПТ. Собственное производство ELEMENT,
              прямые поставки от LUKEY, GOOT, Pro&apos;sKit, Yaxun, Zhongdi и других
              лидеров отрасли.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/catalog" className="btn btn-primary">
                Перейти в каталог
                <ArrowRightIcon size={16} weight="bold" />
              </Link>
              <a href="tel:+74956727198" className="btn btn-secondary">
                <PhoneIcon size={16} weight="fill" />
                +7 (495) 672-71-98
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-10 pt-8 border-t border-cream-400 max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-ink num tracking-tight">5000+</div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-400 mt-0.5">
                  Товаров
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-ink num tracking-tight">24 года</div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-400 mt-0.5">
                  На рынке
                </div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-ink num tracking-tight">6 точек</div>
                <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-400 mt-0.5">
                  В РФ
                </div>
              </div>
            </div>
          </div>

          {/* Hero promo block */}
          <div className="bg-ink text-white rounded-2xl p-8 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
            <div
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(184,114,58,0.25) 0%, transparent 70%)'
              }}
            />
            <div className="relative">
              <div className="text-[10px] text-copper font-bold tracking-[0.15em] uppercase mb-3">
                Собственное производство
              </div>
              <h3 className="text-xl lg:text-2xl font-bold leading-tight mb-2">
                ELEMENT — линейка профессионального оборудования
              </h3>
              <p className="text-sm text-cream-400/80 leading-relaxed">
                Паяльные станции, фены и лабораторные блоки питания собственной разработки.
                Гарантия от производителя.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-6 relative">
              {[
                'Станции 852D++',
                'Фены 858/878',
                'БП 1502D / 3010D',
                'Гарантия 12 мес.'
              ].map((label) => (
                <div
                  key={label}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 flex items-center gap-2 text-xs font-medium text-cream-400"
                >
                  <CheckIcon size={14} weight="bold" className="text-copper" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-16">
        <div className="flex justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">Каталог по категориям</h2>
            <p className="text-sm text-muted-400 mt-1.5">
              Всё для пайки, ремонта и обслуживания электроники
            </p>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-copper hover:text-copper-600 flex items-center gap-1 whitespace-nowrap"
          >
            Весь каталог <ArrowRightIcon size={14} weight="bold" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalog/${cat.slug}`}
              className="surface-card p-6 group hover:border-copper hover:-translate-y-0.5 transition-all flex flex-col gap-3 min-h-[140px]"
            >
              <div className="w-11 h-11 rounded-[10px] bg-cream-100 text-ink flex items-center justify-center group-hover:bg-copper group-hover:text-white transition-colors">
                <CategoryIcon icon={cat.icon} />
              </div>
              <h3 className="text-base font-semibold text-ink">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-white border-t border-b border-cream-400 py-16">
        <div className="container-x">
          <div className="flex justify-between items-end mb-8 gap-4">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">Лидеры продаж</h2>
              <p className="text-sm text-muted-400 mt-1.5">
                Что чаще всего заказывают мастерские и сервисы
              </p>
            </div>
            <Link
              href="/catalog"
              className="text-sm font-semibold text-copper hover:text-copper-600 flex items-center gap-1 whitespace-nowrap"
            >
              Все хиты <ArrowRightIcon size={14} weight="bold" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="container-x py-16">
        <div className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">Почему МЕГАОПТ</h2>
          <p className="text-sm text-muted-400 mt-1.5">
            4 причины работать с нами оптом и в розницу
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ADVANTAGES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface-card p-6">
              <div className="w-10 h-10 rounded-[10px] bg-cream-100 text-copper flex items-center justify-center mb-4">
                <Icon size={20} weight="duotone" />
              </div>
              <h4 className="text-sm font-bold text-ink mb-1.5">{title}</h4>
              <p className="text-xs text-muted-500 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust band */}
      <section className="bg-ink text-white">
        <div className="container-x py-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[10px] text-copper font-bold tracking-[0.15em] uppercase mb-3">
              О компании
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold leading-tight mb-4">
              24 года поставляем электронные компоненты по всей России
            </h2>
            <p className="text-cream-400/80 text-sm leading-relaxed mb-6">
              МЕГАОПТ — торгово-производственная компания. Работаем с радиолюбителями,
              частными мастерами, сервисными центрами и крупным B2B с 2001 года. Свой
              магазин и оптовый склад в Москве, представительства в Белгороде и Чебоксарах.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-copper-400"
            >
              Подробнее о компании <ArrowRightIcon size={14} weight="bold" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '2001', label: 'Год основания' },
              { num: '5000+', label: 'Позиций в наличии' },
              { num: '35+', label: 'Брендов-партнёров' },
              { num: '6', label: 'Точек по РФ' }
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.04] border border-white/[0.08] rounded-[10px] p-4"
              >
                <div className="text-2xl font-extrabold text-copper num tracking-tight">
                  {s.num}
                </div>
                <div className="text-xs text-cream-400/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New products */}
      {newProducts.length > 0 && (
        <section className="container-x py-16">
          <div className="flex justify-between items-end mb-8 gap-4">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">Новинки</h2>
              <p className="text-sm text-muted-400 mt-1.5">
                Свежие поступления от наших партнёров
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {newProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
