import { site, igLink, telLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="images/logo.png" alt="" width="56" height="56" />
          <div>
            <strong>{site.name}</strong>
            <p>{site.tagline}</p>
          </div>
        </div>
        <div className="footer__links">
          <a href={telLink()}>{site.phoneDisplay}</a>
          <a href={igLink()} target="_blank" rel="noreferrer">@{site.instagram}</a>
          <a href={site.mapsLink} target="_blank" rel="noreferrer">{site.address}</a>
        </div>
      </div>
      <div className="container footer__legal">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  );
}
