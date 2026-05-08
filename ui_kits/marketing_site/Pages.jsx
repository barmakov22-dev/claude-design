/* global React, Hero, PropertyCard, FilterBar, Steps, CallbackForm, AgentCard, TrustBar, Icon */
const { useState } = React;

const SAMPLE = [
  { id: 1, photo: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&auto=format&fit=crop',
    price: '8 450 000 ₽', pricePerM: '156 481 ₽/м²',
    rooms: '2-комн.', area: '54 м²', floor: '3/9 эт.',
    address: 'ул. Партизана Железняка, Взлётка',
    badges: [{ kind: 'hit', label: 'Хит' }] },
  { id: 2, photo: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&auto=format&fit=crop',
    price: '12 900 000 ₽', pricePerM: '165 384 ₽/м²',
    rooms: '3-комн.', area: '78 м²', floor: '5/12 эт.',
    address: 'ул. Молокова, Северный',
    badges: [{ kind: 'down', label: 'Снижена' }, { kind: 'verified', label: 'Проверена' }] },
  { id: 3, photo: 'https://images.unsplash.com/photo-1494203484021-3c454daf695d?w=800&auto=format&fit=crop',
    price: '5 200 000 ₽', pricePerM: '136 842 ₽/м²',
    rooms: '1-комн.', area: '38 м²', floor: '7/16 эт.',
    address: 'ул. Авиаторов, Солнечный',
    badges: [{ kind: 'new', label: 'Новый' }] },
  { id: 4, photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop',
    price: '15 800 000 ₽', pricePerM: '182 758 ₽/м²',
    rooms: '4-комн.', area: '86 м²', floor: '8/14 эт.',
    address: 'ул. Дубровинского, Центральный',
    badges: [{ kind: 'verified', label: 'Проверена' }] },
  { id: 5, photo: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop',
    price: '6 950 000 ₽', pricePerM: '141 836 ₽/м²',
    rooms: '2-комн.', area: '49 м²', floor: '2/5 эт.',
    address: 'ул. Парижской Коммуны, Железнодорожный',
    badges: [] },
  { id: 6, photo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop',
    price: '24 500 000 ₽', pricePerM: '233 333 ₽/м²',
    rooms: '4-комн.', area: '105 м²', floor: '10/22 эт.',
    address: 'ул. Алексеева, Взлётка-Сити',
    badges: [{ kind: 'hit', label: 'Хит' }, { kind: 'verified', label: 'Проверена' }] },
];

function HomePage({ onNav, showToast }) {
  const [favs, setFavs] = useState(new Set());
  const [filters, setFilters] = useState([
    { id: 'r2', label: '2-комн.', active: true },
    { id: 'sev', label: 'Северный', active: true },
    { id: 'b8', label: 'До 8 млн ₽', active: false },
    { id: 'bal', label: 'С балконом', active: false },
    { id: 'flr', label: 'Не первый этаж', active: false },
    { id: 'ren', label: 'С ремонтом', active: false },
  ]);

  const toggleFav = (id) => {
    setFavs(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast('Убрали из избранного'); }
      else              { next.add(id);    showToast('Добавили в избранное'); }
      return next;
    });
  };
  const toggleFilter = (id) => {
    setFilters(prev => prev.map(f => f.id === id ? { ...f, active: !f.active } : f));
  };

  return (
    <main>
      <div className="container">
        <Hero onSubmitSearch={() => onNav('contacts')} />

        <section className="section">
          <div className="section__head">
            <div>
              <h2 className="section__title">Свежие предложения</h2>
              <p className="section__sub">Проверенные объекты от прямых собственников и проверенных застройщиков.</p>
            </div>
            <a className="section__link">Весь каталог <Icon name="arrow-right" size={14} /></a>
          </div>

          <div style={{ marginBottom: 24 }}>
            <FilterBar filters={filters} onToggle={toggleFilter} />
          </div>

          <div className="pgrid">
            {SAMPLE.map(p => (
              <PropertyCard key={p.id} p={p} onFav={toggleFav} isFav={favs.has(p.id)} />
            ))}
          </div>
        </section>

        <section className="section-tight">
          <TrustBar />
        </section>

        <section className="section">
          <div className="section__head">
            <div>
              <h2 className="section__title">Как мы работаем</h2>
              <p className="section__sub">Вы платите только за результат — после сделки. Никаких авансов.</p>
            </div>
          </div>
          <Steps />
        </section>

        <section className="section">
          <div className="twocol">
            <CallbackForm onSubmit={(d) => {
              showToast(`Спасибо, ${d.name}! Перезвоним в течение 15 минут.`);
            }} />
            <AgentCard />
          </div>
        </section>
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main>
      <div className="container">
        <section className="about-hero">
          <div className="t-eyebrow" style={{ marginBottom: 16 }}>О компании</div>
          <h1 className="about-hero__title">Мы — про честные сделки, не про эффектные слоганы</h1>
          <p className="about-hero__lede">
            КрасЖильё работает в Красноярске с 2014 года. Семь риелторов,
            два юриста, одна большая собака в офисе. Мы помогаем покупать,
            продавать и арендовать жильё — и считаем нормальным говорить
            клиентам «не покупайте эту квартиру», если она того не стоит.
          </p>
        </section>

        <section className="section-tight">
          <TrustBar />
        </section>

        <section className="section">
          <div className="about-grid">
            <div>
              <h2 className="t-h2" style={{ marginBottom: 16 }}>Откуда мы взялись</h2>
              <p>
                Агентство основали Алексей и Ирина в 2014 году — после того,
                как сами купили первую квартиру и поняли, что 80% рынка
                устроено непрозрачно. Хотели сделать риелторскую услугу,
                за которую не стыдно перед родственниками.
              </p>
              <p>
                Начали с двух человек и одной арендованной комнаты на
                Карла Маркса. Сейчас в команде десять, но логика та же:
                каждая сделка — личная ответственность того, кто её ведёт.
              </p>
            </div>
            <div>
              <h2 className="t-h2" style={{ marginBottom: 16 }}>Что для нас важно</h2>
              <p>
                Мы не работаем со скрытыми комиссиями. Не накручиваем цену
                сверх рыночной. Не давим на клиентов. И не берём в работу
                объекты, в которых не уверены сами.
              </p>
              <p>
                Звучит банально — но мы реально готовы отказаться от сделки,
                если видим, что она невыгодна клиенту. За 12 лет таких
                отказов было около двухсот.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section__head">
            <h2 className="section__title">Принципы работы</h2>
          </div>
          <div className="values">
            <div className="value">
              <div className="value__icon"><Icon name="shield" size={22} color="#2D5BFF" /></div>
              <div className="value__title">Юридическая чистота</div>
              <div className="value__desc">Перед сделкой проверяем историю объекта на 30+ параметров — обременения, наследников, перепланировки.</div>
            </div>
            <div className="value">
              <div className="value__icon"><Icon name="clock" size={22} color="#2D5BFF" /></div>
              <div className="value__title">Быстро, но не на бегу</div>
              <div className="value__desc">Средний срок подбора — 7 дней. Но если нужно подумать дольше — это нормально, мы не торопим.</div>
            </div>
            <div className="value">
              <div className="value__icon"><Icon name="sparkles" size={22} color="#2D5BFF" /></div>
              <div className="value__title">Честная цена</div>
              <div className="value__desc">Комиссия фиксированная, обсуждаем её до начала работы. Никаких сюрпризов в день сделки.</div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section__head">
            <h2 className="section__title">Команда</h2>
            <p className="section__sub">Десять человек — каждый ведёт сделку лично от первой встречи до подписания.</p>
          </div>
          <div className="team">
            {[
              { i: 'АП', n: 'Алексей Петров', r: 'Сооснователь, директор' },
              { i: 'ИП', n: 'Ирина Петрова', r: 'Сооснователь, юрист' },
              { i: 'ЕМ', n: 'Елена Морозова', r: 'Старший риелтор' },
              { i: 'ДК', n: 'Дмитрий Краснов', r: 'Риелтор по новостройкам' },
            ].map(m => (
              <div className="team-card" key={m.n}>
                <div className="team-card__photo">{m.i}</div>
                <div className="team-card__body">
                  <div className="team-card__name">{m.n}</div>
                  <div className="team-card__role">{m.r}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function ContactsPage({ showToast }) {
  return (
    <main>
      <div className="container">
        <section className="about-hero">
          <div className="t-eyebrow" style={{ marginBottom: 16 }}>Контакты</div>
          <h1 className="about-hero__title">Приходите, звоните или пишите</h1>
          <p className="about-hero__lede">
            Офис открыт каждый день кроме воскресенья. Кофе бесплатный,
            предварительная запись не нужна — но если предупредите,
            будем готовы заранее.
          </p>
        </section>

        <section className="section-tight">
          <div className="contacts-grid">
            <div className="contact-info">
              <div className="contact-info__row">
                <div className="contact-info__lbl">Телефон</div>
                <div className="contact-info__val">+7 (391) 200-00-00</div>
                <div className="contact-info__sub">Ежедневно 9:00–20:00</div>
              </div>
              <div className="contact-info__row">
                <div className="contact-info__lbl">Email</div>
                <div className="contact-info__val">info@krasjilio.ru</div>
                <div className="contact-info__sub">Отвечаем в течение часа в рабочее время</div>
              </div>
              <div className="contact-info__row">
                <div className="contact-info__lbl">Офис</div>
                <div className="contact-info__val">Карла Маркса, 95</div>
                <div className="contact-info__sub">Красноярск, БЦ «Метрополь», 4 этаж, офис 412</div>
              </div>
              <div className="contact-info__row">
                <div className="contact-info__lbl">Режим работы</div>
                <div className="contact-info__val">Пн–Сб 9:00–20:00</div>
                <div className="contact-info__sub">Воскресенье — выходной</div>
              </div>
            </div>

            <div className="map-block">
              <svg className="map-pin" viewBox="0 0 40 40">
                <path d="M20 4c-7 0-12 5.5-12 12 0 9 12 20 12 20s12-11 12-20c0-6.5-5-12-12-12z" fill="#2D5BFF"/>
                <circle cx="20" cy="16" r="5" fill="#fff"/>
              </svg>
              <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, background: 'rgba(255,255,255,.95)', padding: '14px 16px', borderRadius: 12 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>БЦ «Метрополь», 4 этаж</div>
                <div style={{ fontSize: 13, color: 'var(--fg-2)', marginTop: 2 }}>10 минут пешком от ост. «Театральная»</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="twocol">
            <CallbackForm onSubmit={(d) => {
              showToast(`Спасибо, ${d.name}! Перезвоним в течение 15 минут.`);
            }} />
            <AgentCard />
          </div>
        </section>
      </div>
    </main>
  );
}

Object.assign(window, { HomePage, AboutPage, ContactsPage });
