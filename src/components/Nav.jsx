import { useEffect, useState } from 'react';
import { useLang } from '../i18n.js';
import { orderLink } from '../data/site.js';

export default function Nav() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="brand" aria-label="MAZA India home">
          <img src="images/logo-wide.png" alt="MAZA" width="128" height="50" />
        </a>
        <nav className="nav__links" aria-label="Main">
          <a href="#menu">{t('navMenu')}</a>
          <a href="#inside">{t('insideEyebrow')}</a>
          <a href="#why">{t('navWhy')}</a>
          <a href="#visit">{t('navVisit')}</a>
        </nav>
        <div className="nav__actions">
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>
              EN
            </button>
            <button className={lang === 'ml' ? 'on' : ''} onClick={() => setLang('ml')} aria-pressed={lang === 'ml'}>
              മല
            </button>
          </div>
          <a className="btn btn--red btn--sm nav__call" href={orderLink()} target="_blank" rel="noreferrer">
            {t('orderOnline')}
          </a>
        </div>
      </div>
    </header>
  );
}
