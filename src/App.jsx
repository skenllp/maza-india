import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { dict, LangCtx } from './i18n.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Menu from './components/Menu.jsx';
import Why from './components/Why.jsx';
import Reviews from './components/Reviews.jsx';
import Gallery from './components/Gallery.jsx';
import Inside from './components/Inside.jsx';
import Team from './components/Team.jsx';
import Instagram from './components/Instagram.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import ActionBar from './components/ActionBar.jsx';

function readLang() {
  try {
    return localStorage.getItem('maza-lang') || 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('maza-lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const ctx = useMemo(
    () => ({ lang, setLang, t: (k) => dict[lang]?.[k] ?? dict.en[k] ?? k }),
    [lang]
  );

  return (
    <LangCtx.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Menu />
          <Inside />
          <Why />
          <Team />
          <Gallery />
          <Reviews />
          <Instagram />
          <Visit />
        </main>
        <Footer />
        <ActionBar />
      </MotionConfig>
    </LangCtx.Provider>
  );
}
