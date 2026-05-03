import Link from 'next/link';
import { TrackerForm } from './TrackerForm';

export const metadata = {
  title: 'Отследить заказ',
  description: 'Введите номер заказа, чтобы узнать его статус и этап доставки.'
};

export default function TrackPage({
  searchParams
}: {
  searchParams: { order?: string };
}) {
  const initialOrder = searchParams.order ?? '';

  return (
    <div className="container-x py-10 max-w-3xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Отследить заказ</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-3">
        Отследить заказ
      </h1>
      <p className="text-base text-muted-500 leading-relaxed mb-8 max-w-xl">
        Введите номер заказа из письма-подтверждения. Здесь вы увидите этап обработки —
        от подтверждения до доставки.
      </p>

      <TrackerForm initialOrder={initialOrder} />

      <div className="bg-cream-100 rounded-2xl p-6 mt-10">
        <h3 className="text-base font-bold text-ink mb-2">Не нашли заказ?</h3>
        <p className="text-sm text-muted-500 leading-relaxed mb-4">
          Бывает, что заказ ещё не успел появиться в системе или вы могли ошибиться в
          номере. Позвоните нам — поможем найти.
        </p>
        <a href="tel:+74956727198" className="btn btn-secondary">
          +7 (495) 672-71-98
        </a>
      </div>
    </div>
  );
}
