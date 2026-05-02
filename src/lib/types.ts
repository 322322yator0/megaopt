export type Category = {
  id: number;
  slug: string;
  name: string;
  parent_id: number | null;
  icon: string | null;
  sort_order: number;
};

export type Brand = {
  id: number;
  slug: string;
  name: string;
  is_own: boolean;
};

export type Product = {
  id: number;
  sku: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  price: number;
  old_price: number | null;
  stock: number;
  category_id: number | null;
  brand_id: number | null;
  images: string[];
  is_bestseller: boolean;
  is_new: boolean;
  is_active: boolean;
  specs: Record<string, string | number | boolean>;
};

export type ProductWithRelations = Product & {
  category: Category | null;
  brand: Brand | null;
};

export type CartItem = {
  productId: number;
  sku: string;
  name: string;
  price: number;
  quantity: number;
  image: string | null;
};

export type OrderInput = {
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  delivery_method: 'pickup' | 'cdek' | 'boxberry' | 'pek';
  delivery_address: string | null;
  payment_method: 'card' | 'sbp' | 'invoice' | 'cash';
  comment: string | null;
  items: CartItem[];
  total: number;
};
