import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/content';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Header({ lang, onChangeLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const links = [
    { href: '#projects', label: copy.nav.projects },
    { href: '#more-projects', label: copy.nav.moreProjects },
    { href: '#stack', label: copy.nav.stack },
    { href: '#journey', label: copy.nav.journey },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a href="#top" className="brand">
          <span className="brand-prompt">PaulCespedes:~$</span>
          <span className="brand-cursor" aria-hidden="true" />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <div className="lang-toggle" role="group" aria-label="Language selector">
            <button
              type="button"
              className={`lang-btn ${lang === 'es' ? 'active' : ''}`}
              onClick={() => onChangeLang('es')}
              aria-pressed={lang === 'es'}
            >
              ES
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="scroll-progress-bar" aria-hidden="true" />
    </header>
  );
}
