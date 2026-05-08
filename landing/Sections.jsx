/* global React, Icon, SOCIAL */
const { useState } = React;

/* ============ HERO ============ */
function HeroSection({ onPrimary, onSecondary }) {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" />
      <div className="hero__inner">
        <span className="hero__eyebrow">
          <span className="dot" />
          Агентство недвижимости в Красноярске
        </span>
        <h1 className="hero__title">
          Ваш квартирный вопрос — <span className="accent">от «хочу»</span> до <span className="turq">«живу».</span>
        </h1>
        <p className="hero__sub">
          Покупка, продажа, аренда, ипотека и дизайнерский ремонт под ключ.
          Помогаем семьям в Красноярске находить жильё, в котором действительно хочется жить.
        </p>
        <div className="hero__ctas">
          <button className="btn btn-on-dark-primary btn-lg" onClick={onPrimary}>
            Подобрать жильё <Icon name="arrow-right" size={18} />
          </button>
          <button className="btn btn-ghost-light btn-lg" onClick={onSecondary}>
            Получить консультацию
          </button>
        </div>
        <div className="hero__chips">
          <span className="hero__chip"><Icon name="check" size={14} /> 6 лет на рынке</span>
          <span className="hero__chip"><Icon name="check" size={14} /> 300+ сделок</span>
          <span className="hero__chip"><Icon name="check" size={14} /> Перезвоним за 15 минут</span>
          <span className="hero__chip"><Icon name="check" size={14} /> Полное юр. сопровождение</span>
        </div>
      </div>
    </section>
  );
}

/* ============ STATS / Доказательства ============ */
const STATS = [
  { num: '6',   small: 'лет', lbl: 'на рынке Красноярска',                icon: 'clock',     variant: '' },
  { num: '300', small: '',    lbl: 'реализованных объектов',              icon: 'building',  variant: 'accent' },
  { num: '220', small: '',    lbl: 'одобренных ипотек',                   icon: 'wallet',    variant: '' },
  { num: '100', small: '+',   lbl: 'семей получили ключи от квартир',     icon: 'key',       variant: '' },
  { num: '50',  small: '',    lbl: 'объектов под быстрый выкуп',          icon: 'sparkles',  variant: '' },
  { num: '80',  small: '',    lbl: 'квартир в новостройках по трейд-ин',  icon: 'route',     variant: 'teal' },
  { num: '40',  small: '',    lbl: 'загородных объектов под 6%',          icon: 'tree-pine', variant: '' },
  { num: '14',  small: 'дн.', lbl: 'средний срок продажи квартиры',       icon: 'badge-check', variant: '' },
];

function StatsSection({ onSell }) {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="section__head">
          <div className="section__eyebrow">Доказательства</div>
          <h2 className="section__title">Цифры, которые легко проверить</h2>
          <p className="section__sub">
            Не «лидер рынка» и не «эксклюзивные предложения». Конкретные результаты —
            за каждым стоят реальные семьи и подписанные сделки.
          </p>
        </div>

        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className={`stat ${s.variant ? 'stat--' + s.variant : ''}`}>
              <div className="stat__icon"><Icon name={s.icon} size={28} color="#fff" stroke={1.6} /></div>
              <div>
                <div className="stat__num">{s.num}{s.small && <span className="small">{s.small}</span>}</div>
                <div className="stat__lbl">{s.lbl}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-cta">
          <div>
            <h3 className="stats-cta__h">Хотите продать жильё?</h3>
            <p className="stats-cta__sub">Оценим бесплатно, найдём покупателя или выкупим сами в течение 14 дней.</p>
          </div>
          <button className="btn btn-primary btn-lg" onClick={onSell}>
            Продать жильё <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
const SERVICES = [
  { icon: 'building', name: 'Покупка квартиры в новостройке',     hint: 'Подбор + сопровождение от застройщика', price: '0 ₽',  kind: 'free' },
  { icon: 'home',     name: 'Строительство жилого дома',           hint: 'Подбор подрядчика, контроль этапов',    price: '0 ₽',  kind: 'free' },
  { icon: 'key',      name: 'Покупка квартиры на вторичном рынке', hint: 'Проверка истории, торг, сделка',         price: '2% · от 100 000 ₽' },
  { icon: 'briefcase',name: 'Продажа коммерческой недвижимости',   hint: 'Маркетинг, переговоры, сделка',          price: '3%' },
  { icon: 'briefcase',name: 'Сдача в аренду коммерции',             hint: 'Поиск арендатора, договор',              price: '1 первый платёж' },
  { icon: 'home',     name: 'Сдача в аренду жилой недвижимости',    hint: 'Подбор жильцов, оформление',             price: '1 первый платёж' },
  { icon: 'wallet',   name: 'Одобрение / рефинансирование ипотеки', hint: 'Подача в 12 банков сразу',               price: '40 000 ₽' },
  { icon: 'file-text',name: 'Юридическое сопровождение сделки',     hint: 'Проверка, договор, регистрация',         price: '60 000 ₽' },
  { icon: 'shield',   name: 'Покупка без первоначального взноса',   hint: 'Подбор схемы и банка',                   price: 'Индивидуально', kind: 'neg' },
];

const DISCOUNTS = [
  { name: 'Повторная сделка со мной',           val: '−10%' },
  { name: 'Покупка после продажи',               val: '−25%' },
  { name: 'Выкуп недвижимости',                  val: 'Индивид.' },
  { name: 'Дизайнерский ремонт квартир',         val: 'Индивид.' },
  { name: 'Загородная недвижимость',             val: '2% · от 100 000 ₽' },
];

function ServicesSection({ onBuy, onCallback }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div className="section__eyebrow">Услуги и стоимость</div>
          <h2 className="section__title">Платите за результат — без скрытых комиссий</h2>
          <p className="section__sub">
            На покупку в новостройке и строительство дома — наша работа бесплатна,
            застройщик платит нам сам. На остальное — фиксированный прайс.
          </p>
        </div>

        <div className="svc-list">
          {SERVICES.map((s, i) => (
            <div className="svc" key={i}>
              <div className="svc__icon"><Icon name={s.icon} size={20} stroke={1.8} /></div>
              <div>
                <div className="svc__name">{s.name}</div>
                <div className="svc__hint">{s.hint}</div>
              </div>
              <div className={`svc__price ${s.kind === 'free' ? 'svc__price--free' : ''} ${s.kind === 'neg' ? 'svc__price--neg' : ''}`}>
                {s.price}
              </div>
            </div>
          ))}
        </div>

        <div className="svc-cta-row">
          <button className="btn btn-primary btn-lg" onClick={onBuy}>
            Купить жильё <Icon name="arrow-right" size={18} />
          </button>
          <button className="btn btn-secondary btn-lg" onClick={onCallback}>
            Задать вопрос риелтору
          </button>
        </div>

        <div className="discount-card">
          <div>
            <div className="section__eyebrow" style={{color:'var(--teal-300)'}}>Скидки постоянным клиентам</div>
            <h3 className="discount-card__h">Возвращаетесь — платите меньше</h3>
            <p className="discount-card__sub">
              Считаем нормальным: чем дольше работаем, тем дешевле наша услуга.
              Скидки суммируются с акциями застройщиков.
            </p>
          </div>
          <div className="discount-list">
            {DISCOUNTS.map((d, i) => (
              <div className="disc-row" key={i}>
                <span className="disc-row__name">{d.name}</span>
                <span className="disc-row__val">{d.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ REVIEWS ============ */
const REVIEWS = [
  { name: 'Мария Л.',     role: 'Купили 2-комн. на Взлётке',  platform: 'VK',
    photo: window.__resources.review1,
    quote: '«Нашли за 9 дней, сторговали 350 тыс.»' },
  { name: 'Андрей К.',    role: 'Продали 3-комн. за 18 дней',  platform: 'RT',
    photo: window.__resources.review2,
    quote: '«Не давили, объяснили цену рынка.»' },
  { name: 'Семья Петровых', role: 'Дом в Емельяново под 6%', platform: 'VK',
    photo: window.__resources.review3,
    quote: '«Помогли с одобрением и подрядчиком.»' },
  { name: 'Ирина В.',     role: 'Ипотека одобрена за 3 дня', platform: 'TG',
    photo: window.__resources.review4,
    quote: '«До этого 2 банка отказали.»' },
  { name: 'Дмитрий Р.',   role: 'Срочный выкуп 1-комн.',     platform: 'RT',
    photo: window.__resources.review5,
    quote: '«Деньги на счёте через 7 дней.»' },
];

function ReviewsSection({ showToast }) {
  return (
    <section className="section" style={{paddingTop: 0}}>
      <div className="container">
        <div className="section__head">
          <div className="section__eyebrow">Отзывы клиентов</div>
          <h2 className="section__title">Видеоотзывы — без актёров и накруток</h2>
          <p className="section__sub">
            Все клиенты согласились записаться сами. Если хотите — соединим напрямую,
            чтобы спросить про нас лично.
          </p>
        </div>
        <div className="reviews">
          {REVIEWS.map((r, i) => (
            <div className="review" key={i} onClick={() => showToast(`Открываем видео — ${r.name} (${r.platform})`)}>
              <div className="review__circle" style={{ backgroundImage: `url(${r.photo})` }}>
                <span className="review__platform">{r.platform}</span>
                <span className="review__play"><Icon name="play" size={18} color="var(--brand-500)" /></span>
              </div>
              <div>
                <div className="review__name">{r.name}</div>
                <div className="review__role">{r.role}</div>
                <p className="review__quote">{r.quote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ OWNER + TEAM ============ */
function OwnerSection() {
  return (
    <section className="section" style={{paddingTop: 0}}>
      <div className="container">
        <div className="section__head">
          <div className="section__eyebrow">Команда</div>
          <h2 className="section__title">Знакомьтесь — Александр Б., собственник</h2>
        </div>

        <div className="owner">
          <div className="owner__photo">
            <img className="owner__photo-img" alt="Александр Б."
                 src={window.__resources.owner} />
            <span className="owner__badge"><Icon name="badge-check" size={14} color="var(--teal-700)" /> Собственник</span>
            <div className="owner__signature">
              <div className="owner__signature-name">Александр Б.</div>
              <div className="owner__signature-role">Основатель · риелтор · 6 лет в недвижимости</div>
            </div>
          </div>
          <div className="owner__body">
            <div className="owner__eyebrow">Как мы помогаем</div>
            <h3 className="owner__h">Сделка — это не «закрыть план». Это переезд семьи.</h3>
            <p className="owner__p">
              За 6 лет провёл 300+ сделок и понял главное: клиент возвращается не к тому,
              кто продал дороже, а к тому, кто разговаривал по-человечески. Поэтому у нас
              нет холодных скриптов, KPI на «впаривание» и навязанных услуг.
            </p>
            <p className="owner__p">
              Берём в работу только те объекты, в которых уверены сами. Если вижу, что квартира
              невыгодна — говорю об этом прямо, даже если уже приехали смотреть.
            </p>
            <div className="owner__values">
              <div className="owner__value">
                <div className="owner__value-icon"><Icon name="handshake" size={16} stroke={1.8} /></div>
                <div>
                  <div className="owner__value-name">Прозрачные комиссии</div>
                  <div className="owner__value-desc">Прайс на сайте — то же, что в договоре.</div>
                </div>
              </div>
              <div className="owner__value">
                <div className="owner__value-icon"><Icon name="shield" size={16} stroke={1.8} /></div>
                <div>
                  <div className="owner__value-name">Юридическая чистота</div>
                  <div className="owner__value-desc">Проверяем историю объекта по 30+ параметрам.</div>
                </div>
              </div>
              <div className="owner__value">
                <div className="owner__value-icon"><Icon name="clock" size={16} stroke={1.8} /></div>
                <div>
                  <div className="owner__value-name">Отвечаем 7/7</div>
                  <div className="owner__value-desc">Перезвон в течение 15 минут в рабочие часы.</div>
                </div>
              </div>
              <div className="owner__value">
                <div className="owner__value-icon"><Icon name="users" size={16} stroke={1.8} /></div>
                <div>
                  <div className="owner__value-name">Личное ведение</div>
                  <div className="owner__value-desc">Одна сделка — один риелтор от и до.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="team-grid">
          <div className="tm">
            <div className="tm__avatar">АБ</div>
            <div>
              <div className="tm__name">Александр Б.</div>
              <div className="tm__years">6 лет · собственник</div>
              <div className="tm__role">Эксперт по сложным сделкам и быстрому выкупу. Веду переговоры там, где «никак не договориться».</div>
              <span className="tm__strong">Лучше всего: торг и срочный выкуп</span>
            </div>
          </div>
          <div className="tm">
            <div className="tm__avatar tm__avatar--teal">ЕМ</div>
            <div>
              <div className="tm__name">Елена М.</div>
              <div className="tm__years">5 лет · ст. риелтор</div>
              <div className="tm__role">Специалист по семейному жилью и ипотеке. Помогает выбирать «квартиру на вырост».</div>
              <span className="tm__strong">Лучше всего: подбор для семей</span>
            </div>
          </div>
          <div className="tm">
            <div className="tm__avatar tm__avatar--graphite">ДК</div>
            <div>
              <div className="tm__name">Дмитрий К.</div>
              <div className="tm__years">4 года · новостройки</div>
              <div className="tm__role">Знает все ЖК Красноярска изнутри: от сроков сдачи до соседей. Работа с трейд-ин.</div>
              <span className="tm__strong">Лучше всего: новостройки и трейд-ин</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ CONTACT (consultation form + info) ============ */
function ContactSection({ onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    onSubmit({ name, phone, note });
    setName(''); setPhone(''); setNote('');
  };
  return (
    <section className="section" style={{paddingTop: 0}} id="contact">
      <div className="container">
        <div className="section__head">
          <div className="section__eyebrow">Связаться с нами</div>
          <h2 className="section__title">Получить консультацию</h2>
          <p className="section__sub">
            Расскажите задачу — перезвоним, разберёмся, предложим варианты. Бесплатно и без обязательств.
          </p>
        </div>

        <div className="contact-block">
          <div className="contact-info">
            <div className="contact-info__row">
              <div className="contact-info__icon"><Icon name="phone" size={18} stroke={1.8} /></div>
              <div>
                <div className="contact-info__lbl">Телефон</div>
                <a className="contact-info__val" href="tel:+73912000000">+7 (391) 200-00-00</a>
                <div className="contact-info__sub">Ежедневно 9:00–20:00</div>
              </div>
            </div>
            <div className="contact-info__row">
              <div className="contact-info__icon"><Icon name="mail" size={18} stroke={1.8} /></div>
              <div>
                <div className="contact-info__lbl">Рабочая почта</div>
                <a className="contact-info__val" href="mailto:work@krasjilio.ru">work@krasjilio.ru</a>
                <div className="contact-info__sub">Отвечаем в течение часа</div>
              </div>
            </div>
            <div className="contact-info__row">
              <div className="contact-info__icon"><Icon name="map-pin" size={18} stroke={1.8} /></div>
              <div>
                <div className="contact-info__lbl">Адрес офиса</div>
                <div className="contact-info__val">Красноярск, ул. Карла Маркса, 95</div>
                <div className="contact-info__sub">БЦ «Метрополь», 4 этаж, офис 412</div>
                <div className="contact-info__links">
                  <a className="map-link" href="#2gis"><Icon name="map-pin" size={14} /> 2ГИС</a>
                  <a className="map-link" href="#yandex"><Icon name="map-pin" size={14} /> Яндекс.Карты</a>
                </div>
              </div>
            </div>
            <div className="contact-info__row">
              <div className="contact-info__icon"><Icon name="users" size={18} stroke={1.8} /></div>
              <div>
                <div className="contact-info__lbl">Соцсети</div>
                <div className="lh-header__social" style={{marginTop: 4}}>
                  {SOCIAL.map(s => (
                    <a key={s.id} className="soc" href={s.url} aria-label={s.label} title={s.label}>{s.svg}</a>
                  ))}
                </div>
              </div>
            </div>

            <div className="note-box">
              <p>
                <strong>Запись на встречу — по телефону.</strong> Чтобы вы нас не ждали зря:
                часть дня мы на выезде на объектах. Позвоните — согласуем удобное время и
                встретим в офисе с готовой подборкой.
              </p>
            </div>
          </div>

          <form className="callback-card" onSubmit={submit}>
            <h3 className="callback-card__h">Перезвоним за 15 минут</h3>
            <p className="callback-card__sub">
              Заполните форму — Александр или старший риелтор перезвонит лично.
            </p>
            <div className="callback-card__fields">
              <input className="input-dark" placeholder="Как к вам обращаться"
                     value={name} onChange={e => setName(e.target.value)} required />
              <input className="input-dark" placeholder="+7 (___) ___-__-__" type="tel"
                     value={phone} onChange={e => setPhone(e.target.value)} required />
              <textarea className="input-dark" placeholder="Что для вас важно? Бюджет, район, сроки — кратко."
                        value={note} onChange={e => setNote(e.target.value)} />
            </div>
            <button className="btn btn-primary btn-lg callback-card__btn" type="submit">
              Жду звонка <Icon name="arrow-right" size={18} />
            </button>
            <div className="callback-card__legal">
              Нажимая кнопку, вы соглашаетесь с <a>политикой обработки персональных данных</a>.
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { HeroSection, StatsSection, ServicesSection, ReviewsSection, OwnerSection, ContactSection });
