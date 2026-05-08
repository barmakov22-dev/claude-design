/* global React */
const { useState } = React;

function Icon({ name, size = 20, color = 'currentColor', stroke = 2 }) {
  const props = {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: color, strokeWidth: stroke,
    strokeLinecap: 'round', strokeLinejoin: 'round'
  };
  const paths = {
    'map-pin': <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
    'phone':   <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></>,
    'mail':    <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></>,
    'heart':   <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>,
    'heart-fill': <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" fill={color} stroke="none"/>,
    'arrow-right': <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    'check':   <path d="M20 6 9 17l-5-5"/>,
    'search':  <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
    'home':    <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    'shield':  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>,
    'clock':   <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    'sparkles':<><path d="M12 3 13.5 8.5 19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/><path d="M19 17l.5 1.8L21.3 19l-1.8.5L19 21l-.5-1.5L17 19l1.5-.5z"/></>,
    'menu':    <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    'chevron-down': <polyline points="6 9 12 15 18 9"/>,
    'x':       <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
}

function Logo({ light = false, size = 32 }) {
  return (
    <a className="kj-header__logo" onClick={(e) => { e.preventDefault?.(); window.__nav?.('home'); }}>
      <img
        src={light ? "../../assets/logo-placeholder-light.svg" : "../../assets/logo-placeholder.svg"}
        height={size}
        alt="КрасЖильё"
      />
    </a>
  );
}

function Header({ active, onNav }) {
  const links = [
    { id: 'home',     label: 'Главная' },
    { id: 'catalog',  label: 'Каталог' },
    { id: 'services', label: 'Услуги' },
    { id: 'about',    label: 'О компании' },
    { id: 'contacts', label: 'Контакты' },
  ];
  return (
    <header className="kj-header">
      <div className="container kj-header__inner">
        <Logo />
        <nav className="kj-header__nav">
          {links.map(l => (
            <a key={l.id}
               className={active === l.id ? 'active' : ''}
               onClick={() => onNav(l.id)}>{l.label}</a>
          ))}
        </nav>
        <a className="kj-header__phone" href="tel:+73912000000">+7 (391) 200-00-00</a>
        <button className="btn btn-primary btn-md"
                onClick={() => onNav('contacts')}>
          Заказать звонок
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__about">
              Агентство недвижимости в Красноярске. Покупка, продажа, аренда.
              Подбор за 7 дней, полное сопровождение сделки.
            </p>
          </div>
          <div className="footer__col">
            <div className="footer__col-h">Услуги</div>
            <a>Покупка</a>
            <a>Продажа</a>
            <a>Аренда</a>
            <a>Ипотека</a>
            <a>Юридическая проверка</a>
          </div>
          <div className="footer__col">
            <div className="footer__col-h">Компания</div>
            <a>О нас</a>
            <a>Команда</a>
            <a>Отзывы</a>
            <a>Вакансии</a>
            <a>Блог</a>
          </div>
          <div className="footer__col">
            <div className="footer__col-h">Контакты</div>
            <a>+7 (391) 200-00-00</a>
            <a>info@krasjilio.ru</a>
            <a>Красноярск, ул. Карла Маркса, 95</a>
            <a>Пн–Сб 9:00–20:00</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 КрасЖильё. ИНН 2466123456</span>
          <span>Политика обработки данных · Публичная оферта</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Logo, Header, Footer });
