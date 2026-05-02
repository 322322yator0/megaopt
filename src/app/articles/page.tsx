import Link from 'next/link';

export const metadata = {
  title: 'Статьи и полезные материалы',
  description:
    'Полезные статьи о пайке, выборе оборудования, ремонте электроники. Советы мастеров и обзоры новинок.'
};

export default function ArticlesPage() {
  return (
    <div className="container-x py-10 max-w-4xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Статьи</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        Статьи и полезные материалы
      </h1>
      <p className="text-lg text-muted-500 leading-relaxed mb-10 max-w-2xl">
        Советы по выбору оборудования, обзоры новинок и инструкции от наших мастеров.
      </p>

      <div className="surface-card p-10 text-center my-8">
        <div className="w-16 h-16 rounded-full bg-cream-200 mx-auto mb-5 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            fill="currentColor"
            viewBox="0 0 256 256"
            className="text-copper"
          >
            <path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-8,160H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40H200Z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-ink mb-2">Раздел в разработке</h2>
        <p className="text-sm text-muted-500 mb-6 max-w-md mx-auto">
          Готовим подборку полезных статей: как выбрать паяльную станцию, обзоры
          оборудования ELEMENT, советы по ремонту смартфонов. Скоро здесь появятся первые
          материалы.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/catalog" className="btn btn-primary">
            Перейти в каталог
          </Link>
          <Link href="/about" className="btn btn-secondary">
            О компании
          </Link>
        </div>
      </div>

      <div className="bg-ink text-white rounded-2xl p-8 mt-10">
        <h3 className="text-xl font-bold mb-2">Нужна консультация по выбору?</h3>
        <p className="text-sm text-cream-400/80 mb-5">
          Менеджеры с опытом 20+ лет помогут подобрать оборудование под вашу задачу.
        </p>
        <a href="tel:+74956727198" className="btn btn-primary">
          +7 (495) 672-71-98
        </a>
      </div>
    </div>
  );
}
