/* global React */
const { useState, useEffect } = React;

function Icon({ name, size = 20, color = 'currentColor', stroke = 2 }) {
  const props = {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: color, strokeWidth: stroke,
    strokeLinecap: 'round', strokeLinejoin: 'round'
  };
  const paths = {
    'phone':   <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></>,
    'mail':    <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></>,
    'map-pin': <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
    'arrow-right': <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    'check':   <path d="M20 6 9 17l-5-5"/>,
    'x':       <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
    'home':    <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    'building':<><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/><path d="M12 14h.01"/></>,
    'key':     <><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3"/></>,
    'briefcase':<><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
    'tree-pine':<><path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14"/><path d="M14 9 17 5m-3 4 3-4M7 14 12 4l5 10"/><path d="M12 22V4"/></>,
    'percent': <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
    'file-text':<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
    'shield':  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>,
    'paint':   <><path d="m5 3 14 6-7 2-2 7z"/><path d="M9 12 2 22"/></>,
    'wallet':  <><path d="M19 7V5a2 2 0 0 0-2-2H4a2 2 0 0 0 0 4h16a1 1 0 0 1 1 1v4"/><path d="M21 12v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></>,
    'play':    <polygon points="6 3 20 12 6 21 6 3"/>,
    'star':    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    'clock':   <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    'users':   <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    'heart':   <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>,
    'handshake':<><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></>,
    'sparkles':<><path d="M12 3 13.5 8.5 19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/></>,
    'route':   <><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></>,
    'badge-check':<><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
}

const SOCIAL = [
  { id: 'vk',  url: '#vk', label: 'ВКонтакте',
    svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.79 16.5h1.05s.32-.04.49-.21c.15-.16.15-.46.15-.46s-.02-1.4.65-1.61c.66-.21 1.5 1.39 2.4 2 .68.46 1.2.36 1.2.36l2.4-.03s1.26-.08.66-1.06c-.05-.08-.35-.73-1.81-2.07-1.52-1.41-1.32-1.18.52-3.59 1.12-1.46 1.56-2.36 1.42-2.74-.13-.36-.93-.27-.93-.27l-2.69.02s-.2-.03-.34.06c-.14.08-.24.29-.24.29s-.43 1.12-1 2.08c-1.21 2.01-1.69 2.12-1.89 2-.46-.29-.35-1.18-.35-1.81 0-1.97.3-2.79-.6-3.01-.3-.07-.52-.12-1.28-.13-.97-.01-1.79.01-2.26.23-.31.15-.55.49-.41.51.18.02.58.1.79.39.27.37.27 1.21.27 1.21s.16 2.27-.36 2.55c-.36.2-.85-.21-1.93-2.04-.55-.94-.97-1.97-.97-1.97s-.08-.2-.22-.31c-.17-.13-.4-.17-.4-.17l-2.56.02s-.39 0-.53.18c-.13.16-.01.49-.01.49s2 4.6 4.27 6.92c2.08 2.13 4.45 1.99 4.45 1.99z"/></svg> },
  { id: 'tg',  url: '#telegram', label: 'Telegram',
    svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 4.5 2.7 11.8c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.6c.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8L22.7 5.7c.4-1.3-.4-1.9-1.2-1.2z"/></svg> },
  { id: 'max', url: '#max', label: 'MAX',
    svg: <span style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:14,letterSpacing:'-.04em'}}>M</span> },
  { id: 'rt',  url: '#rutube', label: 'RuTube',
    svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" opacity=".2"/><polygon points="10 8 16 12 10 16" /></svg> },
];

function Logo({ light = false, height = 32 }) {
  return (
    <a className="lh-header__logo" href="#top">
      <img
        src={light ? window.__resources.logoLight : window.__resources.logoDark}
        height={height}
        alt="КрасЖильё"
      />
    </a>
  );
}

function Header({ onCallback }) {
  return (
    <header className="lh-header">
      <div className="container lh-header__inner">
        <Logo />
        <div className="lh-header__spacer" />
        <a className="lh-header__phone" href="tel:+73912000000">
          <Icon name="phone" size={16} />
          +7 (391) 200-00-00
        </a>
        <div className="lh-header__social">
          {SOCIAL.map(s => (
            <a key={s.id} className="soc" href={s.url} aria-label={s.label} title={s.label}>{s.svg}</a>
          ))}
        </div>
        <button className="btn btn-primary btn-md" onClick={() => onCallback('Заказать звонок')}>
          Заказать звонок
        </button>
      </div>
    </header>
  );
}

function CallbackModal({ open, title, sub, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) { setName(''); setPhone(''); setNote(''); }
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const submit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    onSubmit({ name, phone, note });
  };
  return (
    <div className="modal-back" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">
          <Icon name="x" size={18} />
        </button>
        <h3 className="modal__h">{title}</h3>
        <p className="modal__sub">{sub}</p>
        <div className="modal__fields">
          <input className="input-light" placeholder="Как к вам обращаться"
                 value={name} onChange={e => setName(e.target.value)} required />
          <input className="input-light" placeholder="+7 (___) ___-__-__" type="tel"
                 value={phone} onChange={e => setPhone(e.target.value)} required />
          <textarea className="input-light" placeholder="Что для вас важно? Бюджет, район, сроки — кратко."
                    value={note} onChange={e => setNote(e.target.value)} />
        </div>
        <button className="btn btn-primary btn-lg modal__btn" type="submit">
          Жду звонка <Icon name="arrow-right" size={18} />
        </button>
        <div className="modal__legal">
          Перезвоним в течение 15 минут. Нажимая кнопку, вы соглашаетесь с <a>политикой обработки данных</a>.
        </div>
      </form>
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

function Footer() {
  return (
    <footer className="lh-footer">
      <div className="container">
        <div className="lh-footer__top">
          <div className="lh-footer__brand">
            <Logo light height={36} />
            <p className="lh-footer__about">
              Агентство недвижимости в Красноярске. Покупка, продажа, аренда,
              ипотека, дизайнерский ремонт. Помогаем от «хочу» до «живу».
            </p>
            <div className="lh-header__social" style={{marginTop: 20}}>
              {SOCIAL.map(s => (
                <a key={s.id} className="soc soc--dark" href={s.url} aria-label={s.label}>{s.svg}</a>
              ))}
            </div>
          </div>
          <div className="lh-footer__col">
            <div className="lh-footer__col-h">Услуги</div>
            <a>Покупка квартиры</a>
            <a>Продажа жилья</a>
            <a>Загородная недвижимость</a>
            <a>Коммерческая недвижимость</a>
            <a>Ипотека и рефинансирование</a>
            <a>Дизайнерский ремонт</a>
          </div>
          <div className="lh-footer__col">
            <div className="lh-footer__col-h">Контакты</div>
            <a href="tel:+73912000000">+7 (391) 200-00-00</a>
            <a href="mailto:work@krasjilio.ru">work@krasjilio.ru</a>
            <a>Красноярск, ул. Карла Маркса, 95</a>
            <a>БЦ «Метрополь», офис 412</a>
            <a>Пн–Сб 9:00–20:00</a>
          </div>
        </div>
        <div className="lh-footer__bottom">
          <span>© 2026 КрасЖильё · ИП Александр Б., ИНН 246612345678</span>
          <span>Политика обработки данных · Публичная оферта</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Logo, Header, Footer, CallbackModal, Toast, SOCIAL });
