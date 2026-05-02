# МегаОпт — интернет-магазин

Сайт торгово-производственной компании МЕГАОПТ. Электронные компоненты, паяльное оборудование и инструменты с 2001 года.

## Стек

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — дизайн-система
- **Supabase** — база данных, заказы, RLS
- **Phosphor Icons** — иконки
- **Manrope** — шрифт (через Google Fonts CDN)

## Запуск локально

```bash
npm install
npm run dev
```

Открыть http://localhost:3000

## Переменные окружения

Уже зашиты в `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://hiawrmxsjnlsknmdjjyg.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_JFxer6VgGDMFJlb5BG1bVw_lwIQuIk1
```

## Деплой на Vercel

### Шаг 1. Создать репозиторий на GitHub

```bash
cd megaopt
git init
git add .
git commit -m "init: megaopt website"
git branch -M main
git remote add origin https://github.com/USERNAME/megaopt.git
git push -u origin main
```

### Шаг 2. Импорт на Vercel

1. https://vercel.com/new
2. Выбрать GitHub репозиторий `megaopt`
3. Framework: **Next.js** (определится автоматически)
4. В **Environment Variables** добавить:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://hiawrmxsjnlsknmdjjyg.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = `sb_publishable_JFxer6VgGDMFJlb5BG1bVw_lwIQuIk1`
5. Нажать **Deploy** — через 2 минуты сайт будет на `your-project.vercel.app`

## Структура проекта

```
src/
├── app/
│   ├── page.tsx                    # Главная
│   ├── layout.tsx                  # Корневой лейаут
│   ├── globals.css                 # Стили + Tailwind
│   ├── catalog/
│   │   ├── page.tsx                # Все категории
│   │   └── [slug]/page.tsx         # Категория
│   ├── product/[slug]/page.tsx     # Карточка товара
│   ├── search/page.tsx             # Поиск
│   ├── cart/page.tsx               # Корзина
│   ├── checkout/
│   │   ├── page.tsx                # Оформление
│   │   └── actions.ts              # Server Action создания заказа
│   ├── about/page.tsx              # О компании
│   └── contacts/page.tsx           # Контакты
├── components/
│   ├── Header.tsx                  # Шапка со sticky-навигацией
│   ├── Footer.tsx                  # Футер
│   ├── Logo.tsx
│   ├── ProductCard.tsx
│   ├── AddToCartButton.tsx
│   ├── ProductPlaceholder.tsx
│   └── CategoryIcon.tsx
└── lib/
    ├── types.ts                    # TypeScript-типы
    ├── queries.ts                  # Запросы к Supabase
    ├── utils.ts                    # formatPrice, formatPhone
    ├── cart-context.tsx            # Корзина (localStorage)
    ├── supabase-server.ts
    └── supabase-browser.ts
```

## База данных Supabase

Проект **megaopt** (eu-central-1):

- `categories` — 17 строк (6 главных + 11 подкатегорий)
- `brands` — 15 строк (ELEMENT помечен `is_own=true`)
- `products` — 21 строка с реальными ценами
- `orders` — заказы (RLS: только insert, чтение закрыто)

## Дизайн-система

**Цвета:**
- `ink` — графит `#1A1F26`
- `cream` — тёплый off-white `#F7F4EF`
- `copper` — медный акцент `#B8723A`
- `forest` — статус «в наличии» `#2D4A3E`

**Шрифт:** Manrope (Google Fonts)

## Дальнейшие шаги

- [ ] Добавить настоящие изображения товаров (Supabase Storage)
- [ ] Настроить эквайринг (ЮKassa / СБП)
- [ ] Личный кабинет покупателя
- [ ] Админ-панель для добавления товаров
- [ ] Email-уведомления о заказах

---

© МегаОпт, 2026
