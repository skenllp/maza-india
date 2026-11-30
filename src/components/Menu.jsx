import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../i18n.js';
import { menu } from '../data/menu.js';
import { orderLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { srcSet } from '../img.js';
import { ArrowIcon } from './Icons.jsx';

export default function Menu() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const cat = menu[active];

  return (
    <section id="menu" className="section">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">{t('menuEyebrow')}</p>
          <h2 className="h2">{t('menuTitle')}</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {menu.map((c, i) => (
              <button
                key={c.category}
                role="tab"
                aria-selected={i === active}
                className={`tab ${i === active ? 'tab--on' : ''}`}
                onClick={() => setActive(i)}
              >
                {i === active && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <span className="tab__label">{c.category}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.category}
            className="menu-grid"
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {cat.items.map((item, i) => (
              <motion.article
                key={item.name}
                className="dish"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                {item.image ? (
                  <div className="dish__img">
                    <img src={item.image} srcSet={srcSet(item.image)} sizes="(max-width: 720px) 96px, 400px" alt={item.name} loading="lazy" decoding="async" />
                  </div>
                ) : (
                  <div className="dish__num">{String(i + 1).padStart(2, '0')}</div>
                )}
                {item.tag && <span className="dish__tag">{item.tag}</span>}
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="dish__foot">
                  {item.price != null && <span className="dish__price">₹{item.price}</span>}
                  <a className="dish__order" href={orderLink()} target="_blank" rel="noreferrer" aria-label={`Order ${item.name} online`}>
                    Order <ArrowIcon width={16} height={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="menu__note">
          Prices and today's availability are on our online ordering page.{' '}
          <a href={orderLink()} target="_blank" rel="noreferrer">See the full menu and order →</a>
        </p>
      </div>
    </section>
  );
}
