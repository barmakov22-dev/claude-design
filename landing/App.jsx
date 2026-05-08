/* global React, ReactDOM, Header, Footer, CallbackModal, Toast,
   HeroSection, StatsSection, ServicesSection, ReviewsSection, OwnerSection, ContactSection,
   TweaksPanel, useTweaks, TweakSection, TweakColor, TweakRadio */
const { useState, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#2D5BFF",
  "secondary": "#14B8A6",
  "heroTone": "graphite",
  "statsLayout": "mosaic"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [modal, setModal] = useState(null);  // { title, sub }
  const [toast, setToast] = useState('');
  const toastRef = useRef();

  const showToast = (msg) => {
    clearTimeout(toastRef.current);
    setToast(msg);
    toastRef.current = setTimeout(() => setToast(''), 3500);
  };

  const openModal = (title, sub) => setModal({ title, sub: sub || 'Перезвоним в течение 15 минут — расскажите, что для вас важно.' });
  const closeModal = () => setModal(null);

  const handleSubmit = ({ name }) => {
    closeModal();
    showToast(`Спасибо, ${name}! Перезвоним в течение 15 минут.`);
  };

  // Hero tone variants — apply via inline CSS variable on root
  const heroBgMap = {
    graphite: 'radial-gradient(120% 70% at 90% -10%, #1B2B55 0%, transparent 60%), radial-gradient(80% 60% at 10% 110%, #14B8A622 0%, transparent 60%), #0E1525',
    cobalt:   'radial-gradient(140% 80% at 80% -10%, #2D5BFF 0%, #142C8A 50%, #0E1F66 100%)',
    teal:     'radial-gradient(140% 80% at 80% -10%, #1B2B55 0%, #0E1525 60%), radial-gradient(80% 60% at 20% 110%, #14B8A6 0%, transparent 65%)',
  };

  const styleVars = {
    '--brand-500': t.accent,
    '--teal-500':  t.secondary,
  };

  return (
    <div className="kj-root" data-screen-label="Лендинг" style={styleVars}>
      <style>{`
        .hero { background: ${heroBgMap[t.heroTone] || heroBgMap.graphite} !important; }
        ${t.statsLayout === 'uniform' ? `
          .stats-grid .stat--accent, .stats-grid .stat--teal { background: var(--gray-900) !important; }
          .stats-grid .stat--accent .stat__lbl, .stats-grid .stat--teal .stat__lbl { color: rgba(255,255,255,.7) !important; }
        ` : ''}
      `}</style>

      <Header onCallback={() => openModal('Закажите звонок', 'Перезвоним в течение 15 минут.')} />

      <main>
        <div className="container">
          <HeroSection
            onPrimary={() => openModal('Подберём вам жильё', 'Расскажите бюджет, район и количество комнат — пришлём подборку.')}
            onSecondary={() => openModal('Бесплатная консультация', 'Перезвоним и обсудим вашу ситуацию.')}
          />
        </div>

        <div className="container">
          <StatsSection onSell={() => openModal('Продать жильё', 'Оценим бесплатно. Найдём покупателя или выкупим сами.')} />
        </div>

        <ServicesSection
          onBuy={() => openModal('Купить жильё', 'Подберём 5–8 вариантов под ваш бюджет.')}
          onCallback={() => openModal('Вопрос риелтору', 'Опишите ситуацию — перезвоним и подскажем.')}
        />

        <ReviewsSection showToast={showToast} />

        <OwnerSection />

        <ContactSection onSubmit={handleSubmit} />
      </main>

      <Footer />

      <CallbackModal
        open={!!modal}
        title={modal?.title || ''}
        sub={modal?.sub || ''}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      <Toast msg={toast} />

      <TweaksPanel title="Tweaks · КрасЖильё">
        <TweakSection label="Цвет">
          <TweakColor label="Акцент" value={t.accent}
                      options={['#2D5BFF', '#FF6B35', '#0EA371', '#0E1525']}
                      onChange={(v) => setTweak('accent', v)} />
          <TweakColor label="Вторичный" value={t.secondary}
                      options={['#14B8A6', '#F59E0B', '#8B5CF6', '#EF4444']}
                      onChange={(v) => setTweak('secondary', v)} />
        </TweakSection>
        <TweakSection label="Hero">
          <TweakRadio label="Фон" value={t.heroTone}
                      options={[
                        { value: 'graphite', label: 'Графит' },
                        { value: 'cobalt',   label: 'Кобальт' },
                        { value: 'teal',     label: 'Мята' },
                      ]}
                      onChange={(v) => setTweak('heroTone', v)} />
        </TweakSection>
        <TweakSection label="Статистика">
          <TweakRadio label="Раскраска" value={t.statsLayout}
                      options={[
                        { value: 'mosaic',  label: 'Мозаика' },
                        { value: 'uniform', label: 'Ровно' },
                      ]}
                      onChange={(v) => setTweak('statsLayout', v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
