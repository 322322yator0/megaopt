import Link from 'next/link';

export const metadata = {
  title: 'Избранное',
  description: 'Избранные товары МегаОпт. Сохраняйте интересные позиции и возвращайтесь к ним позже.'
};

export default function FavoritesPage() {
  return (
    <div className="container-x py-10 max-w-4xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Избранное</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">Избранное</h1>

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
            <path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-ink mb-2">Список избранного пуст</h2>
        <p className="text-sm text-muted-500 mb-6 max-w-md mx-auto">
          Нажимайте на сердечко в карточке товара, чтобы добавить его сюда. Так вы
          сможете быстро вернуться к интересным позициям.
        </p>
        <Link href="/catalog" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>
    </div>
  );
}
