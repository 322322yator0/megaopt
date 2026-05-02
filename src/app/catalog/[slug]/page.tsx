import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';
import {
  getCategoryWithChildren,
  getProductsByCategory
} from '@/lib/queries';
import { ProductCard } from '@/components/ProductCard';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}) {
  const data = await getCategoryWithChildren(params.slug);
  if (!data) return {};
  return {
    title: data.category.name,
    description: `${data.category.name} — купить оптом и в розницу в магазине МегаОпт. Доставка по России.`
  };
}

export default async function CategoryPage({
  params
}: {
  params: { slug: string };
}) {
  const data = await getCategoryWithChildren(params.slug);
  if (!data) notFound();
  const { category, children } = data;
  const products = await getProductsByCategory(params.slug);

  return (
    <div className="container-x py-8">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        /{' '}
        <Link href="/catalog" className="hover:text-copper">
          Каталог
        </Link>{' '}
        / <span className="text-ink">{category.name}</span>
      </nav>

      <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-ink mb-1">
        {category.name}
      </h1>
      <p className="text-xs text-muted-400 mb-8 num">
        {products.length} {plural(products.length, 'товар', 'товара', 'товаров')}
      </p>

      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="space-y-6">
          {children.length > 0 && (
            <div className="surface-card p-5">
              <h4 className="text-[11px] font-bold text-ink uppercase tracking-wider mb-3">
                Подкатегории
              </h4>
              <ul className="space-y-1">
                {children.map((sub) => (
                  <li key={sub.id}>
                    <Link
                      href={`/catalog/${sub.slug}`}
                      className="block py-1.5 text-sm text-muted-500 hover:text-copper transition-colors"
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="surface-card p-5">
            <h4 className="text-[11px] font-bold text-ink uppercase tracking-wider mb-3">
              Связаться
            </h4>
            <p className="text-xs text-muted-500 mb-3 leading-relaxed">
              Не нашли нужный товар? Поможем подобрать аналог или закажем под вас.
            </p>
            <a
              href="tel:+74956727198"
              className="block text-sm font-bold text-copper hover:text-copper-600"
            >
              +7 (495) 672-71-98
            </a>
          </div>
        </aside>

        <div>
          {products.length === 0 ? (
            <div className="surface-card p-12 text-center">
              <p className="text-muted-500 mb-4">В этой категории пока нет товаров.</p>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1 text-sm font-semibold text-copper"
              >
                Вернуться в каталог <ArrowRightIcon size={14} weight="bold" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function plural(n: number, one: string, two: string, five: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 19) return five;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return two;
  return five;
}
