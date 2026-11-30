import { useLang } from '../i18n.js';
import { reviews } from '../data/reviews.js';
import Reveal from './Reveal.jsx';
import { StarIcon } from './Icons.jsx';

export default function Reviews() {
  const { t } = useLang();
  if (!reviews.length) return null;

  return (
    <section className="section">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">{t('reviewsEyebrow')}</p>
          <h2 className="h2">{t('reviewsTitle')}</h2>
        </Reveal>
        <div className="reviews">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.08} className="review" as="figure">
              <div className="review__stars" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, s) => (
                  <StarIcon key={s} width={18} height={18} />
                ))}
              </div>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                {r.name}
                {r.source && <span> · {r.source}</span>}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
