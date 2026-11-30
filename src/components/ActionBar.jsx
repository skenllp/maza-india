import { site, telLink, orderLink } from '../data/site.js';
import { PhoneIcon, ArrowIcon, PinIcon } from './Icons.jsx';

// Sticky bottom bar shown on phones only.
export default function ActionBar() {
  return (
    <nav className="actionbar" aria-label="Quick actions">
      <a href={telLink()}>
        <PhoneIcon /> Call
      </a>
      <a className="actionbar__main" href={orderLink()} target="_blank" rel="noreferrer">
        <ArrowIcon /> Order online
      </a>
      <a href={site.mapsLink} target="_blank" rel="noreferrer">
        <PinIcon /> Directions
      </a>
    </nav>
  );
}
