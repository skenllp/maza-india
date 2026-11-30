import { useLang } from '../i18n.js';
import { site, telLink, orderLink } from '../data/site.js';
import { PhoneIcon, ArrowIcon, PinIcon } from './Icons.jsx';

// Sticky bottom bar shown on phones only.
export default function ActionBar() {
  const { t } = useLang();
  return (
    <nav className="actionbar" aria-label="Quick actions">
      <a href={telLink()}>
        <PhoneIcon /> {t('callUs')}
      </a>
      <a className="actionbar__main" href={orderLink()} target="_blank" rel="noreferrer">
        <ArrowIcon /> {t('orderOnline')}
      </a>
      <a href={site.mapsLink} target="_blank" rel="noreferrer">
        <PinIcon /> {t('directions')}
      </a>
    </nav>
  );
}
