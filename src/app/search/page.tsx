import Link from 'next/link';
import { searchProducts } from '@/lib/queries';
import { ProductCard } from '@/components/ProductCard';

export const dynamic = 'force-dynamic';

export const metadata = { title: 'Поиск' };

export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string };
}) {
  const query = (searchParams.q ?? '').trim();
  const products = query ? await searchProducts(query) : [];

  return (
    <div className="container-x py-10">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Поиск</span>
      </nav>
      <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight mb-2">
        Результаты поиска
      </h1>
      {query && (
        <p className="text-sm text-muted-500 mb-8">
          По запросу <span className="font-semibold text-ink">«{query}»</span> найдено{' '}
          <span className="num">{products.length}</span>
        </p>
      )}

      {!query ? (
        <p className="text-muted-500">Введите запрос в строке поиска вверху страницы.</p>
      ) : products.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <p className="text-muted-500 mb-4">Ничего не найдено.</p>
          <p className="text-sm text-muted-400 mb-6">
            Попробуйте упростить запрос или связаться с нами — поможем подобрать.
          </p>
          <a href="tel:+74956727198" className="btn btn-primary inline-flex">
            +7 (495) 672-71-98
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
