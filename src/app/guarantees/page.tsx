import Link from 'next/link';

export const metadata = {
  title: 'Гарантии',
  description:
    'Гарантия 12 месяцев на оборудование ELEMENT и фирменные бренды. Обмен и возврат в течение 14 дней.'
};

export default function GuaranteesPage() {
  return (
    <div className="container-x py-10 max-w-4xl">
      <nav className="text-xs text-muted-400 mb-4">
        <Link href="/" className="hover:text-copper">
          Главная
        </Link>{' '}
        / <span className="text-ink">Гарантии</span>
      </nav>

      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
        Гарантии
      </h1>
      <p className="text-lg text-muted-500 leading-relaxed mb-10 max-w-2xl">
        Мы работаем с 2001 года и отвечаем за качество каждого товара. Гарантия от
        производителя плюс наша поддержка после покупки.
      </p>

      <div className="grid md:grid-cols-2 gap-3 mb-10">
        <div className="surface-card p-6">
          <div className="text-3xl font-extrabold text-copper num mb-1">12 мес.</div>
          <div className="text-sm font-bold text-ink mb-2">На оборудование ELEMENT</div>
          <p className="text-sm text-muted-500 leading-relaxed">
            Паяльные станции, фены, лабораторные блоки питания собственного производства —
            гарантия 12 месяцев с даты покупки.
          </p>
        </div>
        <div className="surface-card p-6">
          <div className="text-3xl font-extrabold text-copper num mb-1">14 дней</div>
          <div className="text-sm font-bold text-ink mb-2">На обмен и возврат</div>
          <p className="text-sm text-muted-500 leading-relaxed">
            Если товар не подошёл — обменяем или вернём деньги в течение 14 дней с момента
            получения. Товар должен быть в полной комплектации.
          </p>
        </div>
        <div className="surface-card p-6">
          <div className="text-3xl font-extrabold text-copper num mb-1">6–12 мес.</div>
          <div className="text-sm font-bold text-ink mb-2">На фирменные бренды</div>
          <p className="text-sm text-muted-500 leading-relaxed">
            LUKEY, GOOT, Pro&apos;sKit, Yaxun, Zhongdi и другие — гарантийный срок указан
            в паспорте товара, обычно от 6 до 12 месяцев.
          </p>
        </div>
        <div className="surface-card p-6">
          <div className="text-3xl font-extrabold text-copper num mb-1">Сертификаты</div>
          <div className="text-sm font-bold text-ink mb-2">По запросу</div>
          <p className="text-sm text-muted-500 leading-relaxed">
            Предоставляем сертификаты соответствия и декларации на продукцию по запросу
            юридических лиц.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-ink mb-5">Что не входит в гарантию</h2>
      <div className="surface-card p-6 mb-10">
        <ul className="space-y-3 text-sm text-muted-500 leading-relaxed">
          <li>· Механические повреждения после покупки</li>
          <li>· Неправильная эксплуатация (нарушение инструкции)</li>
          <li>· Самостоятельный ремонт или вскрытие корпуса</li>
          <li>· Использование расходных материалов несовместимых производителей</li>
          <li>· Естественный износ жал паяльников и нагревательных элементов</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold text-ink mb-5">Как воспользоваться гарантией</h2>
      <div className="space-y-3 mb-10">
        {[
          'Свяжитесь с нами по телефону +7 (495) 672-71-98 или email zakaz@megaopt.ru',
          'Опишите проблему, приложите фото или видео неисправности',
          'Привезите или отправьте товар в офис в Москве (за наш счёт при подтверждённом гарантийном случае)',
          'Мы проводим диагностику и принимаем решение: ремонт, замена или возврат денег'
        ].map((step, i) => (
          <div key={i} className="surface-card p-4 flex gap-4 items-start">
            <div className="w-8 h-8 rounded-lg bg-copper text-white font-bold flex items-center justify-center shrink-0 num">
              {i + 1}
            </div>
            <p className="text-sm text-ink leading-relaxed pt-1">{step}</p>
          </div>
        ))}
      </div>

      <div className="bg-ink text-white rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-2">Гарантийный случай?</h3>
        <p className="text-sm text-cream-400/80 mb-5">
          Звоните, мы поможем разобраться и решить вопрос быстро.
        </p>
        <a href="tel:+74956727198" className="btn btn-primary">
          +7 (495) 672-71-98
        </a>
      </div>
    </div>
  );
}
