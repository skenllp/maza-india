import { site, igLink, telLink, orderLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="images/logo-wide.png" alt="MAZA" width="180" height="70" />
          <p>{site.tagline}</p>
        </div>
        <div className="footer__links">
          <a href={orderLink()} target="_blank" rel="noreferrer">Order online</a>
          <a href={telLink()}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={igLink()} target="_blank" rel="noreferrer">@{site.instagram}</a>
          <a href={site.mapsLink} target="_blank" rel="noreferrer">{site.address}</a>
        </div>
      </div>
      <div className="container footer__legal">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</div>
    </footer>
  );
}
