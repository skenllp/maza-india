import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { menu } from '../data/menu.js';
import { orderLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ArrowIcon } from './Icons.jsx';

export default function Menu() {
  const [active, setActive] = useState(0);
  const cat = menu[active];

  return (
    <section id="menu" className="section">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">On the menu</p>
          <h2 className="h2">Favourites at MAZA</h2>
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
                <div className="dish__img">
                  <img src={item.image} width="800" height="800" alt={item.name} loading="lazy" decoding="async" />
                </div>
                {item.tag && <span className="dish__tag">{item.tag}</span>}
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="dish__foot">
                  <a className="dish__order" href={orderLink()} target="_blank" rel="noreferrer" aria-label={`Order ${item.name} online`}>
                    Order <ArrowIcon width={16} height={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="menu__cta">
          <a className="btn btn--red" href={orderLink()} target="_blank" rel="noreferrer">
            See prices and order online <ArrowIcon />
          </a>
          <p className="menu__note">Today's prices and availability are on our online ordering page.</p>
        </div>
      </div>
    </section>
  );
}
