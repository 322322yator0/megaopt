import Link from 'next/link';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';
import { getRootCategories } from '@/lib/queries';
import { CategoryIcon } from '@/components/CategoryIcon';

export const revalidate = 60;

export const metadata = {
  title: 'Каталог товаров',
  description: 'Каталог электронных компонентов, паяльного оборудования и инструментов МегаОпт.'
};

export default async function CatalogPage() {
  const categories = await getRootCategories();

  return (
    <div className="container-x py-10">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Каталог</span>
      </nav>
      <h1 className="text-3xl font-extrabold tracking-tight text-ink mb-2">
        Каталог товаров
      </h1>
      <p className="text-sm text-muted-500 mb-10 max-w-2xl">
        Более 5000 наименований электронных компонентов, паяльного оборудования,
        инструментов и расходных материалов от производителя.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/catalog/${cat.slug}`}
            className="surface-card p-6 group hover:border-copper hover:-translate-y-0.5 transition-all flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-[10px] bg-cream-100 text-ink flex items-center justify-center flex-shrink-0 group-hover:bg-copper group-hover:text-white transition-colors">
              <CategoryIcon icon={cat.icon} size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-ink mb-1">{cat.name}</h3>
              <span className="text-xs text-copper font-semibold flex items-center gap-1">
                Перейти <ArrowRightIcon size={12} weight="bold" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
