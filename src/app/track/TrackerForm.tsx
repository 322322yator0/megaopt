'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowser } from '@/lib/supabase-browser';
import { formatPrice } from '@/lib/utils';

type OrderStatus = 'new' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

type OrderRow = {
  order_number: string;
  status: OrderStatus;
  customer_name: string;
  delivery_method: string;
  delivery_address: string | null;
  total: number;
  items: Array<{ name: string; quantity: number; price: number }>;
  created_at: string;
  updated_at: string;
};

const STAGES: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'new', label: 'Заказ принят', desc: 'Мы получили заказ и связались с вами' },
  { key: 'confirmed', label: 'Собирается на складе', desc: 'Сборщики готовят заказ к отгрузке' },
  { key: 'shipped', label: 'В пути', desc: 'Передан в службу доставки' },
  { key: 'delivered', label: 'Доставлен', desc: 'Заказ получен' }
];

export function TrackerForm({ initialOrder }: { initialOrder: string }) {
  const router = useRouter();
  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [order, setOrder] = useState<OrderRow | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-search if URL contains ?order=...
  useEffect(() => {
    if (initialOrder) {
      void searchOrder(initialOrder);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialOrder]);

  async function searchOrder(num: string) {
    setLoading(true);
    setError(null);
    setOrder(null);
    const trimmed = num.trim();
    if (!trimmed) {
      setError('Введите номер заказа');
      setLoading(false);
      return;
    }
    try {
      const sb = getSupabaseBrowser();
      const { data, error: dbError } = await sb
        .from('orders')
        .select(
          'order_number, status, customer_name, delivery_method, delivery_address, total, items, created_at, updated_at'
        )
        .eq('order_number', trimmed)
        .maybeSingle();

      if (dbError) {
        setError('Не удалось проверить заказ. Попробуйте ещё раз.');
      } else if (!data) {
        setError(`Заказ с номером ${trimmed} не найден. Проверьте номер ещё раз.`);
      } else {
        setOrder(data as OrderRow);
      }
    } catch {
      setError('Не удалось проверить заказ. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.replace(
      orderNumber.trim() ? `/track?order=${encodeURIComponent(orderNumber.trim())}` : '/track'
    );
    void searchOrder(orderNumber);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="surface-card p-5 mb-6">
        <label htmlFor="order-input" className="block text-sm font-semibold text-ink mb-2">
          Номер заказа
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="order-input"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="например, MG-2026-000123"
            className="flex-1 input-field"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Ищем...' : 'Найти заказ'}
          </button>
        </div>
        {error && <div className="text-sm text-red-600 mt-3">{error}</div>}
      </form>

      {order && order.status === 'cancelled' && (
        <div className="surface-card p-6 border-2 border-red-200 bg-red-50">
          <div className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2">
            Заказ отменён
          </div>
          <h2 className="text-xl font-bold text-ink mb-2">№ {order.order_number}</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Этот заказ был отменён. Если это произошло по ошибке — позвоните нам по
            телефону +7 (495) 672-71-98.
          </p>
        </div>
      )}

      {order && order.status !== 'cancelled' && <OrderTimeline order={order} />}
    </>
  );
}

function OrderTimeline({ order }: { order: OrderRow }) {
  const currentIndex = STAGES.findIndex((s) => s.key === order.status);

  return (
    <div className="surface-card p-6 lg:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2 pb-5 border-b border-cream-300">
        <div>
          <div className="text-xs text-muted-400 mb-1">Заказ</div>
          <h2 className="text-2xl font-extrabold text-ink num tracking-tight">
            № {order.order_number}
          </h2>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-400 mb-1">К оплате / оплачено</div>
          <div className="text-xl font-bold text-ink num">
            {formatPrice(order.total)} ₽
          </div>
        </div>
      </div>

      <div className="space-y-1 my-7">
        {STAGES.map((stage, i) => {
          const done = i < currentIndex;
          const active = i === currentIndex;
          const pending = i > currentIndex;
          return (
            <div key={stage.key} className="flex gap-4 items-start py-2 relative">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                    done
                      ? 'bg-forest text-white'
                      : active
                      ? 'bg-copper text-white ring-4 ring-copper/20'
                      : 'bg-cream-200 text-muted-400'
                  }`}
                >
                  {done ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12l4 4L19 6"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                {i < STAGES.length - 1 && (
                  <div
                    className={`w-0.5 h-10 mt-1 ${
                      done ? 'bg-forest' : 'bg-cream-300'
                    }`}
                  />
                )}
              </div>
              <div className="pt-1.5 pb-3">
                <div
                  className={`text-base font-bold ${
                    pending ? 'text-muted-400' : 'text-ink'
                  }`}
                >
                  {stage.label}
                </div>
                <div className="text-xs text-muted-500 mt-0.5">{stage.desc}</div>
                {active && (
                  <div className="text-[11px] text-copper font-semibold mt-1 uppercase tracking-wider">
                    Сейчас здесь
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 gap-3 pt-5 border-t border-cream-300 text-sm">
        <div>
          <div className="text-muted-400 text-xs mb-0.5">Получатель</div>
          <div className="font-semibold text-ink">{order.customer_name}</div>
        </div>
        <div>
          <div className="text-muted-400 text-xs mb-0.5">Доставка</div>
          <div className="font-semibold text-ink">
            {translateDelivery(order.delivery_method)}
            {order.delivery_address && (
              <span className="block text-xs text-muted-500 font-normal mt-0.5">
                {order.delivery_address}
              </span>
            )}
          </div>
        </div>
      </div>

      {Array.isArray(order.items) && order.items.length > 0 && (
        <div className="pt-5 mt-5 border-t border-cream-300">
          <div className="text-muted-400 text-xs mb-3">Состав заказа</div>
          <ul className="space-y-2">
            {order.items.map((it, i) => (
              <li
                key={i}
                className="flex justify-between gap-3 text-sm border-b border-cream-200 pb-2 last:border-0 last:pb-0"
              >
                <span className="text-ink">
                  {it.name}{' '}
                  <span className="text-muted-400">× {it.quantity}</span>
                </span>
                <span className="font-semibold text-ink num shrink-0">
                  {formatPrice(it.price * it.quantity)} ₽
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-cream-100 rounded-xl p-4 mt-6">
        <div className="text-sm text-ink font-semibold mb-1">Заказ задерживается?</div>
        <p className="text-xs text-muted-500 leading-relaxed mb-3">
          Если этап не меняется несколько дней — позвоните, разберёмся.
        </p>
        <a
          href="tel:+74956727198"
          className="text-sm font-bold text-copper hover:underline"
        >
          +7 (495) 672-71-98
        </a>
      </div>
    </div>
  );
}

function translateDelivery(method: string): string {
  const map: Record<string, string> = {
    pickup: 'Самовывоз',
    cdek: 'СДЭК',
    boxberry: 'Boxberry',
    pek: 'ПЭК',
    post: 'Почта России',
    courier: 'Курьер'
  };
  return map[method] ?? method;
}
