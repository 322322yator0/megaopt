import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  TruckIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  StorefrontIcon,
  CheckCircleIcon
} from '@phosphor-icons/react/dist/ssr';
import { getProductBySlug, getRelatedProducts } from '@/lib/queries';
import { formatPrice } from '@/lib/utils';
import { AddToCartButton } from '@/components/AddToCartButton';
import { ProductCard } from '@/components/ProductCard';
import { ProductPlaceholder } from '@/components/ProductPlaceholder';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.short_description ?? undefined
  };
}

const FEATURES = [
  { Icon: TruckIcon, title: 'Доставка по РФ', text: 'СДЭК / Boxberry / ПЭК · 2–7 дней' },
  { Icon: ShieldCheckIcon, title: 'Гарантия 12 мес.', text: 'Сервисный центр в Москве' },
  { Icon: CreditCardIcon, title: 'Удобная оплата', text: 'Карта · СБП · счёт для юрлиц' },
  { Icon: StorefrontIcon, title: 'Самовывоз', text: 'Москва · Белгород · Чебоксары' }
];

export default async function ProductPage({
  params
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product.category_id, product.id, 4);

  const inStock = product.stock > 0;
  const specs = Object.entries(product.specs ?? {});

  return (
    <>
      <div className="container-x py-4">
        <nav className="text-xs text-muted-400">
          <Link href="/" className="hover:text-copper">
            Главная
          </Link>{' '}
          /{' '}
          <Link href="/catalog" className="hover:text-copper">
            Каталог
          </Link>{' '}
          /{' '}
          {product.category && (
            <>
              <Link
                href={`/catalog/${product.category.slug}`}
                className="hover:text-copper"
              >
                {product.category.name}
              </Link>{' '}
              /{' '}
            </>
          )}
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <div className="container-x pb-12">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12">
          {/* Left: image */}
          <div>
            <div className="relative aspect-square bg-gradient-to-br from-cream-100 to-cream-300 rounded-2xl border border-cream-400 overflow-hidden">
              {product.images?.[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-8"
                  priority
                />
              ) : (
                <ProductPlaceholder size={180} />
              )}
              {product.is_bestseller && (
                <span className="badge badge-hit absolute top-4 left-4 z-10">Хит продаж</span>
              )}
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mt-3">
                {product.images.slice(0, 4).map((img, i) => (
                  <div
                    key={i}
                    className={`relative aspect-square rounded-lg border bg-cream-100 overflow-hidden ${
                      i === 0 ? 'border-2 border-copper' : 'border-cream-400'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      fill
                      sizes="100px"
                      className="object-contain p-2"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: info */}
          <div>
            {product.brand && (
              <div className="text-[10px] text-copper font-bold uppercase tracking-[0.15em] mb-2">
                {product.brand.name} {product.brand.is_own && '· собственное производство'}
              </div>
            )}
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-ink leading-tight mb-2">
              {product.name}
            </h1>
            <div className="text-xs text-muted-400 mb-5 num">
              Артикул: {product.sku}
            </div>

            <div className="bg-cream-100 rounded-xl p-5 mb-5">
              <div className="text-3xl lg:text-4xl font-extrabold text-ink num tracking-tight">
                {formatPrice(product.price)}
                <span className="text-xl font-semibold text-muted-500 ml-1">₽</span>
              </div>
              {inStock ? (
                <div className="flex items-center gap-2 text-sm text-forest font-semibold mt-2">
                  <CheckCircleIcon size={18} weight="fill" />
                  В наличии · отгрузка сегодня
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-muted-500 font-semibold mt-2">
                  Под заказ · уточните срок
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-6">
              <AddToCartButton product={product} variant="full" />
              <a href="tel:+74956727198" className="btn btn-secondary">
                Купить в 1 клик
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 pt-5 border-t border-cream-400">
              {FEATURES.map(({ Icon, title, text }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cream-100 text-copper flex items-center justify-center flex-shrink-0">
                    <Icon size={14} weight="duotone" />
                  </div>
                  <div>
                    <h5 className="text-[13px] font-bold text-ink leading-tight">
                      {title}
                    </h5>
                    <p className="text-[11px] text-muted-400 leading-snug mt-0.5">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description + specs */}
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 mt-12">
          {product.description && (
            <div>
              <h2 className="text-xl font-bold mb-3">Описание</h2>
              <p className="text-sm text-muted-500 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          {specs.length > 0 && (
            <div className="surface-card p-6 h-fit">
              <h3 className="text-base font-bold mb-4">Характеристики</h3>
              <dl className="space-y-2.5">
                {specs.map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between gap-3 text-sm border-b border-cream-300 pb-2.5 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted-500 capitalize">{translateSpec(key)}</dt>
                    <dd className="font-semibold text-ink text-right">
                      {String(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold mb-6">Похожие товары</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function translateSpec(key: string): string {
  const map: Record<string, string> = {
    power: 'Мощность',
    iron_temp: 'Темп. паяльника',
    air_temp: 'Темп. фена',
    voltage: 'Напряжение',
    current: 'Ток',
    display: 'Дисплей',
    channels: 'Каналов',
    warranty: 'Гарантия',
    weight: 'Вес',
    type: 'Тип',
    purity: 'Чистота',
    volume: 'Объём',
    width: 'Ширина',
    length: 'Длина',
    country: 'Страна',
    material: 'Материал',
    esd_safe: 'Антистатика',
    desoldering_gun: 'Демонтажный пистолет',
    usb: 'USB-выход'
  };
  return map[key] ?? key.replace(/_/g, ' ');
}
