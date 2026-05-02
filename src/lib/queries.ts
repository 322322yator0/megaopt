import { getSupabaseServer } from './supabase-server';
import type { Category, Brand, Product, ProductWithRelations } from './types';

export async function getRootCategories(): Promise<Category[]> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .is('parent_id', null)
    .order('sort_order');
  return data ?? [];
}

export async function getAllCategories(): Promise<Category[]> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');
  return data ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  return data;
}

export async function getCategoryWithChildren(slug: string) {
  const supabase = getSupabaseServer();
  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (!category) return null;
  const { data: children } = await supabase
    .from('categories')
    .select('*')
    .eq('parent_id', category.id)
    .order('sort_order');
  return { category, children: children ?? [] };
}

export async function getBestsellers(limit = 8): Promise<ProductWithRelations[]> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .eq('is_bestseller', true)
    .eq('is_active', true)
    .limit(limit);
  return (data ?? []) as ProductWithRelations[];
}

export async function getNewProducts(limit = 8): Promise<ProductWithRelations[]> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .eq('is_new', true)
    .eq('is_active', true)
    .limit(limit);
  return (data ?? []) as ProductWithRelations[];
}

export async function getProductsByCategory(
  categorySlug: string
): Promise<ProductWithRelations[]> {
  const supabase = getSupabaseServer();
  const cat = await getCategoryBySlug(categorySlug);
  if (!cat) return [];
  const { data: subcats } = await supabase
    .from('categories')
    .select('id')
    .eq('parent_id', cat.id);
  const ids = [cat.id, ...(subcats ?? []).map((s) => s.id)];
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .in('category_id', ids)
    .eq('is_active', true)
    .order('is_bestseller', { ascending: false });
  return (data ?? []) as ProductWithRelations[];
}

export async function getProductBySlug(
  slug: string
): Promise<ProductWithRelations | null> {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();
  return data as ProductWithRelations | null;
}

export async function getRelatedProducts(
  categoryId: number | null,
  excludeId: number,
  limit = 4
): Promise<ProductWithRelations[]> {
  if (!categoryId) return [];
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .eq('category_id', categoryId)
    .neq('id', excludeId)
    .eq('is_active', true)
    .limit(limit);
  return (data ?? []) as ProductWithRelations[];
}

export async function searchProducts(query: string): Promise<ProductWithRelations[]> {
  const supabase = getSupabaseServer();
  const term = `%${query}%`;
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*), brand:brands(*)')
    .or(`name.ilike.${term},sku.ilike.${term},short_description.ilike.${term}`)
    .eq('is_active', true)
    .limit(40);
  return (data ?? []) as ProductWithRelations[];
}

export async function getAllBrands(): Promise<Brand[]> {
  const supabase = getSupabaseServer();
  const { data } = await supabase.from('brands').select('*').order('name');
  return data ?? [];
}
