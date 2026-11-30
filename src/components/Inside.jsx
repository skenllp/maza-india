import { useLang } from '../i18n.js';
import Reveal from './Reveal.jsx';
import AutoVideo from './AutoVideo.jsx';

const clips = [
  { n: 1, label: 'The MAZA order counter', main: true },
  { n: 3, label: 'Menu boards above the planters' },
  { n: 2, label: 'Seating area by the windows' },
  { n: 4, label: 'The main dining hall' },
  { n: 5, label: 'Booths and family tables' },
];

export default function Inside() {
  const { t } = useLang();
  return (
    <section id="inside" className="section section--tight">
      <div className="container">
        <Reveal className="section__head inside__head">
          <div>
            <p className="eyebrow">{t('insideEyebrow')}</p>
            <h2 className="h2">{t('insideTitle')}</h2>
          </div>
          <p className="inside__lede">
            A bright, spacious place to sit down with family and friends, right here in Parappanangadi.
          </p>
        </Reveal>
        <div className="inside">
          {clips.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.06} className={`inside__tile ${c.main ? 'inside__tile--main' : ''}`}>
              <AutoVideo src={`videos/interior-${c.n}.mp4`} poster={`videos/interior-${c.n}.jpg`} label={c.label} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
