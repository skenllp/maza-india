import { site, telLink, waLink, orderLink, isOpenNow } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { PinIcon, PhoneIcon, ClockIcon, ChatIcon, ArrowIcon, MailIcon } from './Icons.jsx';

export default function Visit() {
  const open = isOpenNow(site.hours);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapEmbedQuery)}&output=embed`;

  return (
    <section id="visit" className="section">
      <div className="container visit">
        <Reveal className="visit__info">
          <p className="eyebrow">Visit us</p>
          <h2 className="h2">Come hungry.</h2>

          <ul className="facts">
            <li>
              <PinIcon />
              <div>
                <span>Where</span>
                <a href={site.mapsLink} target="_blank" rel="noreferrer">{site.address}</a>
              </div>
            </li>
            <li>
              <PhoneIcon />
              <div>
                <span>Phone</span>
                <a href={telLink()}>{site.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <MailIcon />
              <div>
                <span>Email</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </li>
            {site.hours && (
              <li>
                <ClockIcon />
                <div>
                  <span>
                    Hours{' '}
                    <em className={`status ${open ? 'status--open' : ''}`}>{open ? 'Open now' : 'Closed now'}</em>
                  </span>
                  {site.hours.label ?? `${site.hours.open} – ${site.hours.close}`}
                </div>
              </li>
            )}
          </ul>

          <div className="hero__ctas">
            <a className="btn btn--red" href={orderLink()} target="_blank" rel="noreferrer">
              Order online <ArrowIcon />
            </a>
            <a className="btn btn--ghost" href={waLink()} target="_blank" rel="noreferrer">
              <ChatIcon /> WhatsApp
            </a>
            <a className="btn btn--ghost" href={telLink()}>
              <PhoneIcon /> Call
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="visit__map">
          <iframe title="Map to MAZA India" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}
