import { useEffect, useState } from 'react';
import { orderLink } from '../data/site.js';
import { MenuIcon, CloseIcon } from './Icons.jsx';

const links = [
  { href: '#menu', label: 'Menu' },
  { href: '#inside', label: 'Inside MAZA' },
  { href: '#why', label: 'Why MAZA' },
  { href: '#visit', label: 'Visit' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const items = links.map((l) => (
    <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
      {l.label}
    </a>
  ));

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="brand" aria-label="MAZA India home">
          <img src="images/logo-wide.png" alt="MAZA" width="128" height="50" />
        </a>
        <nav className="nav__links" aria-label="Main">
          {items}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--red btn--sm nav__call" href={orderLink()} target="_blank" rel="noreferrer">
            Order online
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="nav-drawer" className="nav__drawer" aria-label="Main">
          {items}
        </nav>
      )}
    </header>
  );
}
