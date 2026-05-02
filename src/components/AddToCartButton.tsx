'use client';

import { useState } from 'react';
import { ShoppingCartIcon, CheckIcon } from '@phosphor-icons/react/dist/ssr';
import { useCart } from '@/lib/cart-context';
import type { ProductWithRelations } from '@/lib/types';

type Variant = 'icon' | 'full';

export function AddToCartButton({
  product,
  variant = 'icon',
  quantity = 1
}: {
  product: ProductWithRelations;
  variant?: Variant;
  quantity?: number;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images?.[0] ?? null
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  if (variant === 'icon') {
    return (
      <button
        onClick={handleAdd}
        aria-label="Добавить в корзину"
        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
          added ? 'bg-forest text-white' : 'bg-ink text-white hover:bg-copper'
        }`}
      >
        {added ? <CheckIcon size={16} weight="bold" /> : <ShoppingCartIcon size={16} />}
      </button>
    );
  }

  return (
    <button onClick={handleAdd} className={`btn ${added ? 'bg-forest text-white' : 'btn-primary'} w-full`}>
      {added ? (
        <>
          <CheckIcon size={18} weight="bold" />
          Добавлено в корзину
        </>
      ) : (
        <>
          <ShoppingCartIcon size={18} />
          Добавить в корзину
        </>
      )}
    </button>
  );
}
