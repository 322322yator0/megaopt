'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';
import { createOrderAction } from './actions';
import type { OrderInput } from '@/lib/types';

type DeliveryMethod = OrderInput['delivery_method'];
type PaymentMethod = OrderInput['payment_method'];

const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string; hint: string }[] = [
  { value: 'pickup', label: 'Самовывоз', hint: 'Москва, ул. Электродная 10 — бесплатно' },
  { value: 'cdek', label: 'СДЭК', hint: '2–7 дней по РФ' },
  { value: 'boxberry', label: 'Boxberry', hint: '3–7 дней, более 4500 пунктов' },
  { value: 'pek', label: 'ПЭК', hint: 'Для крупного и оптового заказа' }
];

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; hint: string }[] = [
  { value: 'card', label: 'Картой онлайн', hint: 'Visa / Mastercard / МИР' },
  { value: 'sbp', label: 'СБП', hint: 'Перевод по QR-коду' },
  { value: 'invoice', label: 'Счёт для юр. лица', hint: 'С НДС, безналичный расчёт' },
  { value: 'cash', label: 'При самовывозе', hint: 'Наличные или карта на месте' }
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [delivery, setDelivery] = useState<DeliveryMethod>('pickup');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('card');
  const [comment, setComment] = useState('');

  if (success) {
    return (
      <div className="container-x py-16 max-w-xl text-center">
        <div className="inline-flex w-16 h-16 items-center justify-center bg-forest-50 text-forest rounded-full mb-6">
          <CheckCircleIcon size={36} weight="fill" />
        </div>
        <h1 className="text-2xl font-extrabold mb-2">Заказ принят!</h1>
        <p className="text-muted-500 mb-2">
          Ваш заказ <span className="font-bold text-ink num">{success}</span> успешно
          оформлен.
        </p>
        <p className="text-sm text-muted-500 mb-8">
          Мы свяжемся с вами в течение часа в рабочее время для подтверждения.
        </p>
        <Link href="/catalog" className="btn btn-primary inline-flex">
          Вернуться к покупкам <ArrowRightIcon size={16} weight="bold" />
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-16 text-center">
        <h1 className="text-2xl font-extrabold mb-2">Корзина пуста</h1>
        <Link href="/catalog" className="btn btn-primary inline-flex mt-4">
          Перейти в каталог <ArrowRightIcon size={16} weight="bold" />
        </Link>
      </div>
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (delivery !== 'pickup' && !address.trim()) {
      setError('Укажите адрес доставки');
      return;
    }

    startTransition(async () => {
      const result = await createOrderAction({
        customer_name: name,
        customer_phone: phone,
        customer_email: email || null,
        delivery_method: delivery,
        delivery_address: delivery === 'pickup' ? null : address,
        payment_method: payment,
        comment: comment || null,
        items,
        total
      });
      if (result.ok) {
        clear();
        setSuccess(result.orderNumber);
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight mb-8">
        Оформление заказа
      </h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-6">
          {/* Customer */}
          <section className="surface-card p-6">
            <h2 className="text-base font-bold mb-4">Контактные данные</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold text-muted-500 mb-1.5 block">Имя *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  placeholder="Иван Петров"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-muted-500 mb-1.5 block">
                  Телефон *
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-field"
                  placeholder="+7 (___) ___-__-__"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-xs font-semibold text-muted-500 mb-1.5 block">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="example@mail.ru"
                />
              </label>
            </div>
          </section>

          {/* Delivery */}
          <section className="surface-card p-6">
            <h2 className="text-base font-bold mb-4">Способ доставки</h2>
            <div className="space-y-2">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                    delivery === opt.value
                      ? 'border-copper bg-cream-100'
                      : 'border-cream-400 hover:border-muted-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={opt.value}
                    checked={delivery === opt.value}
                    onChange={() => setDelivery(opt.value)}
                    className="mt-0.5 accent-copper"
                  />
                  <div>
                    <div className="text-sm font-semibold text-ink">{opt.label}</div>
                    <div className="text-xs text-muted-400 mt-0.5">{opt.hint}</div>
                  </div>
                </label>
              ))}
            </div>
            {delivery !== 'pickup' && (
              <label className="block mt-4">
                <span className="text-xs font-semibold text-muted-500 mb-1.5 block">
                  Адрес или пункт выдачи *
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="input-field"
                  placeholder="Город, улица, дом, квартира"
                />
              </label>
            )}
          </section>

          {/* Payment */}
          <section className="surface-card p-6">
            <h2 className="text-base font-bold mb-4">Способ оплаты</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                    payment === opt.value
                      ? 'border-copper bg-cream-100'
                      : 'border-cream-400 hover:border-muted-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={payment === opt.value}
                    onChange={() => setPayment(opt.value)}
                    className="mt-0.5 accent-copper"
                  />
                  <div>
                    <div className="text-sm font-semibold text-ink">{opt.label}</div>
                    <div className="text-xs text-muted-400 mt-0.5">{opt.hint}</div>
                  </div>
                </label>
              ))}
            </div>
            <p className="text-xs text-muted-400 mt-4 leading-relaxed">
              Онлайн-оплата временно недоступна — менеджер свяжется с вами для уточнения
              удобного способа.
            </p>
          </section>

          {/* Comment */}
          <section className="surface-card p-6">
            <h2 className="text-base font-bold mb-4">Комментарий к заказу</h2>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="input-field h-auto py-3 resize-none"
              placeholder="Например: уточнить наличие, нужен счёт, аналог..."
            />
          </section>
        </div>

        <aside className="surface-card p-6 h-fit lg:sticky lg:top-32">
          <h3 className="text-base font-bold mb-4">Ваш заказ</h3>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-2">
            {items.map((item) => (
              <div key={item.productId} className="flex gap-3 text-sm">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-ink truncate">{item.name}</div>
                  <div className="text-xs text-muted-400 num">
                    {item.quantity} × {formatPrice(item.price)} ₽
                  </div>
                </div>
                <div className="font-semibold num whitespace-nowrap">
                  {formatPrice(item.price * item.quantity)} ₽
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-baseline pt-4 border-t border-cream-400 mb-5">
            <span className="text-sm text-muted-500">Итого</span>
            <span className="text-2xl font-extrabold num tracking-tight">
              {formatPrice(total)} ₽
            </span>
          </div>

          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              {error}
            </div>
          )}

          <button type="submit" disabled={isPending} className="btn btn-primary w-full">
            {isPending ? 'Оформляем...' : 'Подтвердить заказ'}
          </button>

          <p className="text-[11px] text-muted-400 mt-3 leading-relaxed">
            Нажимая «Подтвердить», вы соглашаетесь с обработкой персональных данных.
          </p>
        </aside>
      </form>
    </div>
  );
}
