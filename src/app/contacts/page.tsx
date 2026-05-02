import Link from 'next/link';
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon
} from '@phosphor-icons/react/dist/ssr';

export const metadata = {
  title: 'Контакты',
  description: 'Телефоны, адрес и часы работы магазинов МегаОпт.'
};

const SHOPS = [
  {
    city: 'Москва (главный офис)',
    address: 'ул. Электродная, 10',
    metro: 'м. Шоссе Энтузиастов',
    hours: 'Пн–Чт 10:00–19:00, Пт до 18:00',
    isMain: true
  },
  { city: 'Москва', address: 'дополнительная точка', metro: '', hours: '' },
  { city: 'Белгород', address: 'торговая точка', metro: '', hours: '' },
  { city: 'Чебоксары', address: 'торговая точка', metro: '', hours: '' }
];

export default function ContactsPage() {
  return (
    <div className="container-x py-10 max-w-5xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Контакты</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-8">Контакты</h1>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <div className="surface-card p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-cream-100 text-copper flex items-center justify-center flex-shrink-0">
              <PhoneIcon size={20} weight="fill" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink mb-1">Оптовый отдел</h3>
              <a
                href="tel:+74956727198"
                className="block text-base font-bold text-ink hover:text-copper"
              >
                +7 (495) 672-71-98
              </a>
              <a
                href="tel:+74956727196"
                className="block text-base font-bold text-ink hover:text-copper"
              >
                +7 (495) 672-71-96
              </a>
            </div>
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-cream-100 text-copper flex items-center justify-center flex-shrink-0">
              <EnvelopeIcon size={20} weight="fill" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink mb-1">Email</h3>
              <a
                href="mailto:zakaz@megaopt.ru"
                className="text-base font-bold text-ink hover:text-copper"
              >
                zakaz@megaopt.ru
              </a>
              <p className="text-xs text-muted-400 mt-2">Отвечаем в течение часа в рабочее время</p>
            </div>
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-cream-100 text-copper flex items-center justify-center flex-shrink-0">
              <MapPinIcon size={20} weight="fill" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink mb-1">Адрес главного офиса</h3>
              <p className="text-sm text-muted-500">
                Москва, ул. Электродная, 10
                <br />
                метро Шоссе Энтузиастов
              </p>
            </div>
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-cream-100 text-copper flex items-center justify-center flex-shrink-0">
              <ClockIcon size={20} weight="fill" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink mb-1">Часы работы</h3>
              <p className="text-sm text-muted-500">
                Пн–Чт 10:00–19:00
                <br />
                Пт 10:00–18:00
                <br />
                Сб, Вс — выходной
              </p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Наши магазины</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {SHOPS.map((shop, i) => (
          <div
            key={i}
            className={`surface-card p-5 ${shop.isMain ? 'border-copper bg-cream-100' : ''}`}
          >
            <div className="text-sm font-bold text-ink mb-1">{shop.city}</div>
            <div className="text-sm text-muted-500">{shop.address}</div>
            {shop.metro && <div className="text-xs text-muted-400 mt-1">{shop.metro}</div>}
            {shop.hours && <div className="text-xs text-muted-400 mt-1">{shop.hours}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
