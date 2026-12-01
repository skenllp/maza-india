import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { menu } from '../data/menu.js';
import { orderLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ArrowIcon } from './Icons.jsx';

// Fetch a category's photos before it is opened, so switching tabs feels instant.
const fetched = new Set();
const preload = (category) =>
  category?.items.forEach(({ image }) => {
    if (fetched.has(image)) return;
    fetched.add(image);
    new Image().src = image;
  });

export default function Menu() {
  const [[active, direction], setTab] = useState([0, 0]);
  const cat = menu[active];
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: '600px' });

  // Once the menu is close to the screen, load this tab and the ones beside it.
  useEffect(() => {
    if (near) [active, active + 1, active - 1].forEach((i) => preload(menu[i]));
  }, [near, active]);

  return (
    <section id="menu" ref={ref} className="section">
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
                onPointerEnter={() => preload(c)}
                onPointerDown={() => preload(c)}
                onClick={() => i !== active && setTab([i, i > active ? 1 : -1])}
              >
                {i === active && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <span className="tab__label">{c.category}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* The new tab slides in from the side that was tapped, with no wait for the old one. */}
        <div className="menu-stage">
          <motion.div
            key={cat.category}
            className="menu-grid"
            role="tabpanel"
            initial={direction ? { opacity: 0, x: direction * 48 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {cat.items.map((item) => (
              <article key={item.name} className="dish">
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
              </article>
            ))}
          </motion.div>
        </div>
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
