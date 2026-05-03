'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  MagnifyingGlassIcon,
  PhoneIcon,
  HeartIcon,
  ShoppingCartIcon,
  ListIcon,
  XIcon
} from '@phosphor-icons/react/dist/ssr';
import { useCart } from '@/lib/cart-context';
import { Logo } from './Logo';

const NAV_LINKS = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/catalog/soldering-equipment', label: 'Паяльное оборудование' },
  { href: '/catalog/measuring-instruments', label: 'Измерительные приборы' },
  { href: '/catalog/phone-parts', label: 'Запчасти для смартфонов' },
  { href: '/catalog/tools', label: 'Инструменты' },
  { href: '/catalog/consumables', label: 'Расходные материалы' },
  { href: '/about', label: 'О компании' }
];

export function Header() {
  const { count } = useCart();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="bg-white border-b border-cream-400 sticky top-0 z-40">
      {/* Top info strip */}
      <div className="bg-ink text-cream-400/80 text-xs">
        <div className="container-x flex items-center justify-between py-2 gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="hidden sm:inline">Москва, ул. Электродная, 10</span>
            <span className="hidden sm:inline opacity-40">·</span>
            <span>Пн–Чт 10:00–19:00 · Пт до 18:00</span>
          </div>
          <div className="hidden md:flex items-center gap-5">
            <Link href="/track" className="hover:text-copper transition-colors">
              Отследить заказ
            </Link>
            <Link href="/contacts" className="hover:text-copper transition-colors">
              Где купить
            </Link>
            <Link href="/delivery" className="hover:text-copper transition-colors">
              Доставка и оплата
            </Link>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="container-x flex items-center gap-4 py-4">
        <button
          className="lg:hidden p-2 -ml-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Меню"
        >
          {mobileOpen ? <XIcon size={22} /> : <ListIcon size={22} />}
        </button>

        <Logo />

        <form onSubmit={onSearch} className="hidden md:flex flex-1 max-w-xl relative">
          <MagnifyingGlassIcon
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-400"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск: паяльник, мультиметр, флюс…"
            className="input-field pl-11"
          />
        </form>

        <div className="flex items-center gap-2 ml-auto">
          <a
            href="tel:+74956727198"
            className="hidden lg:flex items-center gap-2 text-sm font-semibold text-ink hover:text-copper transition-colors"
          >
            <PhoneIcon size={18} weight="fill" />
            <span>+7 (495) 672-71-98</span>
          </a>
          <Link
            href="/favorites"
            className="hidden sm:flex w-10 h-10 items-center justify-center rounded-lg border border-cream-400 bg-cream-50 hover:bg-cream-200 transition-colors"
            aria-label="Избранное"
          >
            <HeartIcon size={18} />
          </Link>
          <Link
            href="/cart"
            className="relative flex w-10 h-10 items-center justify-center rounded-lg border border-cream-400 bg-cream-50 hover:bg-cream-200 transition-colors"
            aria-label="Корзина"
          >
            <ShoppingCartIcon size={18} />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-copper text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center num">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <form onSubmit={onSearch} className="md:hidden px-4 pb-3 relative">
        <MagnifyingGlassIcon
          size={18}
          className="absolute left-7 top-1/2 -translate-y-1/2 text-muted-400"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск товаров…"
          className="input-field pl-11"
        />
      </form>

      {/* Desktop nav */}
      <nav className="hidden lg:flex container-x gap-1 overflow-x-auto border-t border-cream-400">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-3.5 text-[13px] font-medium text-muted-500 whitespace-nowrap border-b-2 border-transparent hover:text-ink hover:border-copper transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-cream-400 bg-white">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sm font-medium border-b border-cream-200 hover:bg-cream-100"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+74956727198"
            className="block px-4 py-3 text-sm font-bold text-copper border-b border-cream-200"
          >
            +7 (495) 672-71-98
          </a>
        </nav>
      )}
    </header>
  );
}
