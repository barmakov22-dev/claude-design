/* global React, Icon */
const { useState } = React;

function Hero({ onSubmitSearch }) {
  return (
    <section className="hero">
      <div className="hero__eyebrow">Агентство недвижимости в Красноярске</div>
      <h1 className="hero__title">Найдём квартиру <em>за 7 дней —</em> без накруток</h1>
      <p className="hero__sub">
        Подберём варианты под ваш бюджет, проверим документы и сопроводим до сделки.
        Сначала смотрим — потом обсуждаем оплату.
      </p>
      <div className="hero__ctas">
        <button className="btn btn-primary btn-lg" onClick={onSubmitSearch}>
          Подобрать квартиру <Icon name="arrow-right" size={18} />
        </button>
        <button className="btn btn-ghost-light btn-lg">Смотреть каталог</button>
      </div>
      <div className="hero__stats">
        <div><div className="hero__stat-num">2 380</div><div className="hero__stat-lbl">сделок за 12 лет</div></div>
        <div><div className="hero__stat-num">7 дней</div><div className="hero__stat-lbl">средний срок подбора</div></div>
        <div><div className="hero__stat-num">4,9 / 5</div><div className="hero__stat-lbl">оценка на 2ГИС</div></div>
      </div>
    </section>
  );
}

function PropertyCard({ p, onFav, isFav }) {
  return (
    <article className="pcard">
      <div className="pcard__photo" style={{ backgroundImage: `url(${p.photo})` }}>
        <div className="pcard__badges">
          {p.badges?.map(b => <span key={b.label} className={`badge badge-${b.kind}`}>{b.label}</span>)}
        </div>
        <button className="pcard__heart" onClick={(e) => { e.stopPropagation(); onFav(p.id); }}>
          <Icon name={isFav ? 'heart-fill' : 'heart'} size={18}
                color={isFav ? '#EF4444' : '#0E1525'} />
        </button>
      </div>
      <div className="pcard__body">
        <div className="pcard__price">{p.price}<span className="pcard__pricem"> · {p.pricePerM}</span></div>
        <div className="pcard__meta">{p.rooms} · {p.area} · {p.floor}</div>
        <div className="pcard__addr"><Icon name="map-pin" size={14} color="var(--fg-3)" /> {p.address}</div>
      </div>
    </article>
  );
}

function FilterBar({ filters, onToggle }) {
  return (
    <div className="filter-bar">
      {filters.map(f => (
        <button key={f.id} className={`chip ${f.active ? 'active' : ''}`} onClick={() => onToggle(f.id)}>
          {f.label}{f.active && <span className="chip__x">×</span>}
        </button>
      ))}
    </div>
  );
}

function Steps() {
  const items = [
    { n: '01', t: 'Заявка', d: 'Заполните форму или позвоните. Уточним, что для вас важно.' },
    { n: '02', t: 'Подбор', d: 'Подберём 5–8 вариантов под ваш бюджет и район.' },
    { n: '03', t: 'Просмотры', d: 'Поедем смотреть квартиры в удобное вам время.' },
    { n: '04', t: 'Сделка', d: 'Проверим документы, поможем с ипотекой, оформим всё под ключ.' },
  ];
  return (
    <div className="steps">
      {items.map(s => (
        <div className="step" key={s.n}>
          <div className="step__num">{s.n}</div>
          <div className="step__title">{s.t}</div>
          <div className="step__desc">{s.d}</div>
        </div>
      ))}
    </div>
  );
}

function CallbackForm({ onSubmit, big = true }) {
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
    <form className="callback" onSubmit={submit}>
      <h2 className="callback__h">Перезвоним за 15 минут</h2>
      <p className="callback__sub">Расскажите, что ищете — подберём варианты бесплатно.</p>
      <div className="callback__fields">
        <input className="input" placeholder="Как к вам обращаться"
               value={name} onChange={e => setName(e.target.value)} required />
        <input className="input" placeholder="+7 (___) ___-__-__"
               value={phone} onChange={e => setPhone(e.target.value)} required />
        {big && (
          <textarea className="input" placeholder="Что ищете? Бюджет, район, количество комнат — кратко."
                    value={note} onChange={e => setNote(e.target.value)} />
        )}
      </div>
      <button className="btn btn-primary btn-lg callback__btn" type="submit">
        Жду звонка <Icon name="arrow-right" size={18} />
      </button>
      <div className="callback__legal">
        Нажимая кнопку, вы соглашаетесь с <a>политикой обработки персональных данных</a>.
      </div>
    </form>
  );
}

function AgentCard() {
  return (
    <div className="agent">
      <div className="agent__avatar">ЕМ</div>
      <div className="agent__name">Елена Морозова</div>
      <div className="agent__role">Старший риелтор · 9 лет в недвижимости</div>
      <p className="agent__quote">
        «Не ищу „просто квартиру“ — ищу ту, в которой вы будете рады прожить
        ближайшие 5–10 лет. Поэтому всегда спрашиваю про шум, лифты и соседей.»
      </p>
      <div className="agent__metrics">
        <div><div className="agent__metric-num">412</div><div className="agent__metric-lbl">сделок</div></div>
        <div><div className="agent__metric-num">96%</div><div className="agent__metric-lbl">рекомендаций</div></div>
        <div><div className="agent__metric-num">7 дн</div><div className="agent__metric-lbl">ср. срок</div></div>
      </div>
    </div>
  );
}

function TrustBar() {
  const items = [
    { n: '12 лет', l: 'на рынке Красноярска' },
    { n: '2 380', l: 'успешных сделок' },
    { n: '4,9 / 5', l: 'оценка на 2ГИС' },
    { n: '15 мин', l: 'среднее время отклика' },
  ];
  return (
    <div className="trust">
      {items.map(i => (
        <div key={i.l} className="trust__item">
          <div className="trust__num">{i.n}</div>
          <div className="trust__lbl">{i.l}</div>
        </div>
      ))}
    </div>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div className="toast">
      <span className="toast__icon"><Icon name="check" size={12} color="#fff" stroke={3} /></span>
      {msg}
    </div>
  );
}

Object.assign(window, {
  Hero, PropertyCard, FilterBar, Steps, CallbackForm, AgentCard, TrustBar, Toast
});
