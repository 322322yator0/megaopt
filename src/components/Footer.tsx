import Link from 'next/link';
import { Logo } from './Logo';

const FOOTER_GROUPS = [
  {
    title: 'Каталог',
    links: [
      { href: '/catalog/soldering-equipment', label: 'Паяльное оборудование' },
      { href: '/catalog/measuring-instruments', label: 'Измерительные приборы' },
      { href: '/catalog/phone-parts', label: 'Запчасти для смартфонов' },
      { href: '/catalog/tools', label: 'Инструменты' },
      { href: '/catalog/consumables', label: 'Расходные материалы' }
    ]
  },
  {
    title: 'Покупателям',
    links: [
      { href: '/track', label: 'Отследить заказ' },
      { href: '/contacts', label: 'Где купить' },
      { href: '/delivery', label: 'Доставка и оплата' },
      { href: '/guarantees', label: 'Гарантии' },
      { href: '/wholesale', label: 'Оптовикам' }
    ]
  },
  {
    title: 'Компания',
    links: [
      { href: '/about', label: 'О нас' },
      { href: '/contacts', label: 'Контакты' },
      { href: '/articles', label: 'Статьи' },
      { href: '/privacy', label: 'Конфиденциальность' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-muted-400 mt-12">
      <div className="container-x py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-8">
          <div className="col-span-2 md:col-span-1">
            <Logo invert className="mb-4" />
            <p className="text-sm leading-relaxed mb-4 max-w-xs">
              Торгово-производственная компания. Электронные компоненты, паяльное
              оборудование и инструменты с 2001 года.
            </p>
            <a
              href="tel:+74956727198"
              className="block text-white text-base font-bold hover:text-copper transition-colors"
            >
              +7 (495) 672-71-98
            </a>
            <a
              href="tel:+74956727196"
              className="block text-white text-base font-bold hover:text-copper transition-colors"
            >
              +7 (495) 672-71-96
            </a>
            <a
              href="mailto:zakaz@megaopt.ru"
              className="block text-sm mt-2 hover:text-copper transition-colors"
            >
              zakaz@megaopt.ru
            </a>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">
                {group.title}
              </h5>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-copper transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs">
          <div>© 2026 МегаОпт · Все права защищены</div>
          <div>Москва, ул. Электродная, 10 · Пн–Чт 10:00–19:00, Пт до 18:00</div>
        </div>
      </div>
    </footer>
  );
}
