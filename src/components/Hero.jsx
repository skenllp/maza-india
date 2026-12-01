import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { site, orderLink, isOpenNow } from '../data/site.js';
import { ArrowIcon, PinIcon } from './Icons.jsx';

const ease = [0.22, 1, 0.36, 1];
const words = ['TASTE', 'THE', 'MAZA.'];
const ROTATE_MS = 4500;

// Cut-out product photos in public/images/hero.
const products = [
  { id: 'bucket', name: 'Broast Bucket · 8 pcs', alt: 'MAZA bucket of broasted chicken with fries, khubz and dips' },
  { id: 'burger', steam: false, name: 'Maza Maple Burger', alt: 'Maza Maple Burger with crispy chicken, cheese and slaw' },
  { id: 'box', name: 'Broast Box · 2 pcs', alt: 'MAZA box with two pieces of broasted chicken, fries and dips' },
];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const open = isOpenNow(site.hours);

  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const product = products[active];

  // Rotate through the products until the visitor picks one.
  useEffect(() => {
    if (!auto || reduce) return;
    // Restarted for each product so it stays in step with the thumbnail progress ring.
    const id = setTimeout(() => setActive((i) => (i + 1) % products.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [active, auto, reduce]);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="container hero__grid">
        <div className="hero__intro">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            {open !== null && (
              <span className={`status ${open ? 'status--open' : ''}`}>{open ? 'Open now' : 'Closed now'}</span>
            )}
            Fried chicken · Parappanangadi, Kerala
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
                </motion.span>{' '}
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
        >
          <motion.div className="hero__stage" style={{ y: stageY, scale: stageScale }}>
            <div className="hero__ring" aria-hidden="true" />
            <div className="hero__float">
              <AnimatePresence initial={false}>
                <motion.img
                  key={product.id}
                  className="hero__product"
                  src={`images/hero/${product.id}.webp`}
                  alt={product.alt}
                  width="800"
                  height="700"
                  initial={{ opacity: 0, x: 60, rotate: 6 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -60, rotate: -6 }}
                  transition={{ duration: 0.7, ease }}
                />
              </AnimatePresence>
              {product.steam !== false && (
                <div className="hero__steam" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
          </motion.div>
          <p className="hero__caption">{product.name}</p>
          <div className="hero__picks" role="group" aria-label="Featured dishes">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className="hero__pick"
                aria-pressed={i === active}
                aria-label={p.name}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
              >
                <img src={`images/hero/${p.id}.webp`} alt="" />
                {i === active && auto && !reduce && (
                  <svg className="hero__progress" viewBox="0 0 68 68" aria-hidden="true">
                    <rect x="1" y="1" width="66" height="66" rx="17" pathLength="100" style={{ animationDuration: `${ROTATE_MS}ms` }} />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="hero__text">
          <motion.p className="hero__lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }}>
            Where great taste meets unforgettable moments. Crispy, golden chicken made to be shared with the people you love.
          </motion.p>
          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }}>
            <a className="btn btn--red" href={orderLink()} target="_blank" rel="noreferrer">
              Order online <ArrowIcon />
            </a>
            <a className="btn btn--ghost" href={site.mapsLink} target="_blank" rel="noreferrer">
              <PinIcon /> Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
