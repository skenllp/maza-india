import { site, igLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { InstaIcon } from './Icons.jsx';

export default function Instagram() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="ig">
          <div className="ig__copy">
            <p className="eyebrow eyebrow--gold">Follow the fun</p>
            <h2 className="h2">New offers and moments, every day</h2>
            <a className="btn btn--cream" href={igLink()} target="_blank" rel="noreferrer">
              <InstaIcon /> Follow on Instagram
            </a>
          </div>
          <div className="ig__handle" aria-hidden="true">@{site.instagram}</div>
        </Reveal>
      </div>
    </section>
  );
}
