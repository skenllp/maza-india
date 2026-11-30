import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLang } from '../i18n.js';
import { site, orderLink, isOpenNow } from '../data/site.js';
import { ArrowIcon, PinIcon } from './Icons.jsx';
import { srcSet } from '../img.js';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const open = isOpenNow(site.hours);

  const words = ['TASTE', 'THE', 'MAZA.'];

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            {open !== null && (
              <span className={`status ${open ? 'status--open' : ''}`}>{open ? t('openNow') : t('closedNow')}</span>
            )}
            {t('eyebrow')}
          </motion.p>

          <h1 className="hero__title">
            {words.map((w, i) => (
              <span className="hero__word-mask" key={w}>
                <motion.span
                  className={`hero__word ${i === 2 ? 'accent' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="hero__lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }}>
            {t('heroLine')}
          </motion.p>

          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }}>
            <a className="btn btn--red" href={orderLink()} target="_blank" rel="noreferrer">
              {t('orderOnline')} <ArrowIcon />
            </a>
            <a className="btn btn--ghost" href={site.mapsLink} target="_blank" rel="noreferrer">
              <PinIcon /> {t('directions')}
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
        >
          <motion.div className="hero__frame" style={{ y: imgY }}>
            {site.heroVideo ? (
              <video src={site.heroVideo} autoPlay muted loop playsInline poster="images/burger.jpg" />
            ) : (
              <picture>
                <source media="(max-width: 720px)" srcSet="images/burger-hero.jpg" />
                <motion.img style={{ scale: imgScale }} src="images/burger.jpg" srcSet={srcSet('images/burger.jpg')} sizes="(max-width: 960px) 100vw, 640px" fetchpriority="high" alt="MAZA crispy chicken burger with cheese and lettuce" />
              </picture>
            )}
          </motion.div>
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, rotate: -20, scale: 0.6 }}
            animate={{ opacity: 1, rotate: -8, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            <img src="images/logo.png" alt="" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
