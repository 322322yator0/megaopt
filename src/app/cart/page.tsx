'use client';

import Link from 'next/link';
import { TrashIcon, MinusIcon, PlusIcon, ArrowRightIcon, ShoppingCartIcon } from '@phosphor-icons/react/dist/ssr';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, total, count, setQuantity, removeItem } = useCart();

  if (count === 0) {
    return (
      <div className="container-x py-16 text-center">
        <div className="inline-flex w-20 h-20 items-center justify-center bg-cream-200 rounded-full text-muted-400 mb-6">
          <ShoppingCartIcon size={36} />
        </div>
        <h1 className="text-2xl font-extrabold mb-2">Корзина пуста</h1>
        <p className="text-muted-500 mb-6">Добавьте товары из каталога, чтобы оформить заказ.</p>
        <Link href="/catalog" className="btn btn-primary inline-flex">
          Перейти в каталог <ArrowRightIcon size={16} weight="bold" />
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight mb-8">Корзина</h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.productId}
              className="surface-card p-4 flex items-center gap-4"
            >
              <div className="w-20 h-20 rounded-lg bg-cream-100 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-ink truncate">
                  {item.name}
                </h3>
                <div className="text-xs text-muted-400 mt-0.5 num">
                  Артикул: {item.sku}
                </div>
                <div className="text-base font-bold text-ink mt-1 num">
                  {formatPrice(item.price)} ₽
                </div>
              </div>

              <div className="flex items-center gap-1.5 border border-cream-400 rounded-lg p-1">
                <button
                  onClick={() => setQuantity(item.productId, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-cream-100"
                  aria-label="Уменьшить"
                >
                  <MinusIcon size={14} />
                </button>
                <span className="w-8 text-center text-sm font-semibold num">
                  {item.quantity}
                </span>
                <button
                  onClick={() => setQuantity(item.productId, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-cream-100"
                  aria-label="Увеличить"
                >
                  <PlusIcon size={14} />
                </button>
              </div>

              <button
                onClick={() => removeItem(item.productId)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-400 hover:text-red-600 hover:bg-cream-100"
                aria-label="Удалить"
              >
                <TrashIcon size={16} />
              </button>
            </div>
          ))}
        </div>

        <aside className="surface-card p-6 h-fit lg:sticky lg:top-32">
          <h3 className="text-base font-bold mb-4">Ваш заказ</h3>
          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-500">Товаров</span>
              <span className="font-semibold num">{count}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-500">Доставка</span>
              <span className="font-semibold">рассчитывается</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline pt-4 border-t border-cream-400 mb-5">
            <span className="text-sm text-muted-500">Итого</span>
            <span className="text-2xl font-extrabold num tracking-tight">
              {formatPrice(total)} ₽
            </span>
          </div>
          <Link href="/checkout" className="btn btn-primary w-full">
            Оформить заказ <ArrowRightIcon size={16} weight="bold" />
          </Link>
          <Link href="/catalog" className="block text-center text-sm text-muted-500 hover:text-copper mt-3">
            Продолжить покупки
          </Link>
        </aside>
      </div>
    </div>
  );
}
