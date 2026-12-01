import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { menu } from '../data/menu.js';
import { orderLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ArrowIcon } from './Icons.jsx';

// Pops up above a tab when it is picked. There is no emoji for a chicken bucket, so that tab uses our own bucket photo.
const emoji = { Broasted: '🍗', 'Buckets & Combos': <img src="images/hero/bucket.webp" alt="" />, 'Burgers & Sandwiches': '🍔', Sides: '🍟', Drinks: '🥤' };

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
  // Where the emoji pops up, measured from the picked tab.
  const [pop, setPop] = useState(null);
  const pick = (i, button) => {
    if (i === active) return;
    const tab = button.getBoundingClientRect();
    const wrap = button.closest('.tabs-wrap').getBoundingClientRect();
    setPop({ x: tab.left - wrap.left + tab.width / 2, y: tab.top - wrap.top + tab.height * 0.3 });
    setTab([i, i > active ? 1 : -1]);
  };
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
          {/* The emoji sits outside .tabs, which scrolls sideways on phones and would cut it off. */}
          <div className="tabs-wrap">
            <div className="tabs" role="tablist" aria-label="Menu categories">
              {menu.map((c, i) => (
                <button
                  key={c.category}
                  role="tab"
                  aria-selected={i === active}
                  className={`tab ${i === active ? 'tab--on' : ''}`}
                  onPointerEnter={() => preload(c)}
                  onPointerDown={() => preload(c)}
                  onClick={(e) => pick(i, e.currentTarget)}
                >
                  {i === active && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} />}
                  <span className="tab__label">{c.category}</span>
                </button>
              ))}
            </div>
            {pop && (
              <span key={active} className="tab__emoji" style={{ left: pop.x, top: pop.y }} aria-hidden="true">{emoji[cat.category]}</span>
            )}
          </div>
        </Reveal>

        {/* After a tab switch the cards pop in one after another (see .menu-grid--pop). */}
        <div className="menu-stage">
          <div key={cat.category} className={`menu-grid ${direction ? 'menu-grid--pop' : ''}`} role="tabpanel">
            {cat.items.map((item, i) => (
              <article key={item.name} className="dish" style={{ '--i': i }}>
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
          </div>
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
