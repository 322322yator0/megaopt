import Image from 'next/image';
import Link from 'next/link';
import type { ProductWithRelations } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { AddToCartButton } from './AddToCartButton';
import { ProductPlaceholder } from './ProductPlaceholder';
import { FavoriteButton } from './FavoriteButton';

export function ProductCard({ product }: { product: ProductWithRelations }) {
  const inStock = product.stock > 0;
  const photo = product.images?.[0];

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group surface-card overflow-hidden flex flex-col transition-all duration-200 hover:border-ink hover:-translate-y-0.5"
    >
      <div className="relative aspect-square bg-gradient-to-br from-cream-100 to-cream-300 border-b border-cream-400">
        {photo ? (
          <Image
            src={photo}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <ProductPlaceholder size={70} />
        )}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.is_bestseller && <span className="badge badge-hit">Хит</span>}
          {product.is_new && <span className="badge badge-new">Новинка</span>}
        </div>
        <FavoriteButton />
      </div>

      <div className="p-4 flex flex-col flex-1">
        {product.brand && (
          <div className="text-[10px] text-copper font-bold uppercase tracking-wider mb-1.5">
            {product.brand.name}
          </div>
        )}
        <h3 className="text-sm font-semibold text-ink leading-snug mb-1 line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>
        {product.short_description && (
          <p className="text-xs text-muted-400 mb-3 line-clamp-2 min-h-[32px]">
            {product.short_description}
          </p>
        )}

        {inStock && (
          <div className="flex items-center gap-1.5 text-[11px] text-forest font-semibold mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-forest" />В наличии
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="text-lg font-extrabold text-ink num tracking-tight">
            {formatPrice(product.price)}
            <span className="text-sm font-semibold text-muted-500 ml-0.5">₽</span>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </Link>
  );
}
