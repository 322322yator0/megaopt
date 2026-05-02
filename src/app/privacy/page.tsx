import Link from 'next/link';

export const metadata = {
  title: 'Политика конфиденциальности',
  description:
    'Политика обработки персональных данных МегаОпт. Как мы собираем, храним и защищаем ваши данные.'
};

export default function PrivacyPage() {
  return (
    <div className="container-x py-10 max-w-3xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Конфиденциальность</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        Политика конфиденциальности
      </h1>
      <p className="text-sm text-muted-400 mb-10">
        Дата вступления в силу: 1 мая 2026 года
      </p>

      <div className="prose-content space-y-8 text-ink">
        <section>
          <h2 className="text-xl font-bold mb-3">1. Общие положения</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Настоящая Политика конфиденциальности определяет порядок обработки и защиты
            персональных данных пользователей сайта megaopt.ru (далее — «Сайт»),
            принадлежащего ООО «МегаОпт» (далее — «Компания»). Используя Сайт, вы
            соглашаетесь с условиями этой Политики.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. Какие данные мы собираем</h2>
          <p className="text-sm text-muted-500 leading-relaxed mb-3">
            Мы собираем только те данные, которые необходимы для оформления заказа и
            связи с покупателем:
          </p>
          <ul className="text-sm text-muted-500 leading-relaxed space-y-2 list-disc pl-5">
            <li>Имя и фамилия</li>
            <li>Номер телефона</li>
            <li>Адрес электронной почты</li>
            <li>Адрес доставки</li>
            <li>Реквизиты юридического лица (если заказ оформляется на компанию)</li>
            <li>Данные о заказах и истории покупок</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. Цели обработки данных</h2>
          <p className="text-sm text-muted-500 leading-relaxed mb-3">
            Мы используем ваши данные исключительно для:
          </p>
          <ul className="text-sm text-muted-500 leading-relaxed space-y-2 list-disc pl-5">
            <li>Оформления и обработки заказов</li>
            <li>Доставки товара и связи с покупателем</li>
            <li>Выставления счетов и оформления документов для юридических лиц</li>
            <li>Информирования о статусе заказа</li>
            <li>Гарантийной поддержки и работы с возвратами</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Хранение и защита данных</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Мы храним персональные данные на защищённых серверах и применяем технические и
            организационные меры для защиты от несанкционированного доступа, изменения,
            раскрытия или уничтожения. Доступ к данным имеют только сотрудники, для
            которых это необходимо для выполнения служебных обязанностей.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">5. Передача данных третьим лицам</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Мы не продаём и не передаём ваши данные третьим лицам, за исключением случаев,
            когда это необходимо для исполнения заказа: транспортным компаниям (СДЭК,
            Boxberry, ПЭК, EMS) для доставки и платёжным системам для проведения оплаты.
            В этих случаях передаются только данные, необходимые для выполнения услуги.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">6. Файлы cookie</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Сайт использует файлы cookie для запоминания товаров в корзине, авторизации и
            улучшения работы сайта. Вы можете отключить cookie в настройках браузера, но
            это может повлиять на работу некоторых функций сайта.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">7. Ваши права</h2>
          <p className="text-sm text-muted-500 leading-relaxed mb-3">
            В соответствии с Федеральным законом № 152-ФЗ «О персональных данных» вы
            имеете право:
          </p>
          <ul className="text-sm text-muted-500 leading-relaxed space-y-2 list-disc pl-5">
            <li>Получать информацию об обработке ваших данных</li>
            <li>Требовать уточнения, блокировки или удаления данных</li>
            <li>Отозвать согласие на обработку данных</li>
            <li>Обжаловать действия Компании в Роскомнадзоре или суде</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Изменения политики</h2>
          <p className="text-sm text-muted-500 leading-relaxed">
            Мы можем обновлять эту Политику. Актуальная версия всегда доступна на этой
            странице. Существенные изменения будут опубликованы заранее.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">9. Контакты</h2>
          <p className="text-sm text-muted-500 leading-relaxed mb-3">
            По всем вопросам обработки персональных данных обращайтесь:
          </p>
          <div className="surface-card p-5">
            <p className="text-sm text-ink mb-1">
              <strong>Адрес:</strong> Москва, ул. Электродная, 10
            </p>
            <p className="text-sm text-ink mb-1">
              <strong>Телефон:</strong>{' '}
              <a href="tel:+74956727198" className="text-copper hover:underline">
                +7 (495) 672-71-98
              </a>
            </p>
            <p className="text-sm text-ink">
              <strong>Email:</strong>{' '}
              <a
                href="mailto:zakaz@megaopt.ru"
                className="text-copper hover:underline"
              >
                zakaz@megaopt.ru
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
