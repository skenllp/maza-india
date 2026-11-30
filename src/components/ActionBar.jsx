import { useLang } from '../i18n.js';
import { site, telLink, waLink } from '../data/site.js';
import { PhoneIcon, ChatIcon, PinIcon } from './Icons.jsx';

// Sticky bottom bar shown on phones only.
export default function ActionBar() {
  const { t } = useLang();
  return (
    <nav className="actionbar" aria-label="Quick actions">
      <a href={telLink()}>
        <PhoneIcon /> {t('callUs')}
      </a>
      <a className="actionbar__main" href={waLink()} target="_blank" rel="noreferrer">
        <ChatIcon /> WhatsApp
      </a>
      <a href={site.mapsLink} target="_blank" rel="noreferrer">
        <PinIcon /> {t('directions')}
      </a>
    </nav>
  );
}
