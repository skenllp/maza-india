import { useLang } from '../i18n.js';
import Reveal from './Reveal.jsx';

const points = [
  { title: 'Made fresh', text: 'Cooked to order so every piece arrives hot and crisp.' },
  { title: 'Made for sharing', text: 'Buckets and combos that bring the whole table together.' },
  { title: 'Proudly local', text: 'Right here in Parappanangadi, with a place to sit and enjoy.' },
  { title: 'Always something new', text: 'Fresh offers and moments every day on Instagram.' },
];

export default function Why() {
  const { t } = useLang();
  return (
    <section id="why" className="section section--dark">
      <div className="container why">
        <Reveal className="why__head">
          <p className="eyebrow eyebrow--gold">{t('whyEyebrow')}</p>
          <h2 className="h2">{t('whyTitle')}</h2>
        </Reveal>
        <div className="why__grid">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="why__card">
              <span className="why__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
