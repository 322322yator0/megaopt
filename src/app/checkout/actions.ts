'use server';

import { getSupabaseServer } from '@/lib/supabase-server';
import { generateOrderNumber } from '@/lib/utils';
import type { OrderInput } from '@/lib/types';

export type CreateOrderResult =
  | { ok: true; orderNumber: string }
  | { ok: false; error: string };

export async function createOrderAction(input: OrderInput): Promise<CreateOrderResult> {
  // Server-side validation
  if (!input.customer_name?.trim()) return { ok: false, error: 'Укажите имя' };
  if (!input.customer_phone?.trim()) return { ok: false, error: 'Укажите телефон' };
  if (!input.items || input.items.length === 0)
    return { ok: false, error: 'Корзина пуста' };
  if (input.total <= 0) return { ok: false, error: 'Некорректная сумма' };

  const orderNumber = generateOrderNumber();
  const supabase = getSupabaseServer();

  const { error } = await supabase.from('orders').insert({
    order_number: orderNumber,
    status: 'new',
    customer_name: input.customer_name.trim(),
    customer_phone: input.customer_phone.trim(),
    customer_email: input.customer_email?.trim() || null,
    delivery_method: input.delivery_method,
    delivery_address: input.delivery_address?.trim() || null,
    payment_method: input.payment_method,
    comment: input.comment?.trim() || null,
    items: input.items,
    total: input.total
  });

  if (error) {
    console.error('Order insert failed:', error);
    return { ok: false, error: 'Не удалось сохранить заказ. Попробуйте ещё раз.' };
  }

  return { ok: true, orderNumber };
}
