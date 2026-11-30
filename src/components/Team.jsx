import { useLang } from '../i18n.js';
import Reveal from './Reveal.jsx';
import { srcSet } from '../img.js';

export default function Team() {
  const { t } = useLang();
  return (
    <section className="section section--tight">
      <div className="container team">
        <Reveal className="team__photo">
          <img src="images/owners.jpg" srcSet={srcSet('images/owners.jpg')} sizes="(max-width: 960px) 100vw, 700px" decoding="async" alt="The team behind MAZA India at the restaurant opening" loading="lazy" />
        </Reveal>
        <Reveal delay={0.1} className="team__copy">
          <p className="eyebrow">{t('teamEyebrow')}</p>
          <h2 className="h2">{t('teamTitle')}</h2>
          <p>
            MAZA India is brought to Parappanangadi by a team who wanted to share the taste they love with
            their home town. Every box that leaves our kitchen carries that promise.
          </p>
          {/* Add the owners' names here, e.g. <p className="team__names">Name · Name · Name</p> */}
        </Reveal>
      </div>
    </section>
  );
}
