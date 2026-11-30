import { useLang } from '../i18n.js';
import { site, igLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { InstaIcon } from './Icons.jsx';

export default function Instagram() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <Reveal className="ig">
          <div className="ig__copy">
            <p className="eyebrow eyebrow--gold">{t('igEyebrow')}</p>
            <h2 className="h2">{t('igTitle')}</h2>
            <a className="btn btn--cream" href={igLink()} target="_blank" rel="noreferrer">
              <InstaIcon /> {t('igCta')}
            </a>
          </div>
          <div className="ig__handle" aria-hidden="true">@{site.instagram}</div>
        </Reveal>
      </div>
    </section>
  );
}
