import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Smartphone,
} from 'lucide-react';
import { Header } from './components/Header';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { SlimFileWorkbench } from './components/SlimFileWorkbench';
import { SkillsMatrix } from './components/SkillsMatrix';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ContactSection } from './components/ContactSection';
import { Language, PROFILE, UI_COPY } from './data/content';

const STORAGE_KEY = 'paul-portfolio-lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'es';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [emailCopied, setEmailCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const copy = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? 'Paul Cespedes — Ing. de Software & Desarrollador Mobile'
        : 'Paul Cespedes — Software Engineer & Mobile Developer';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <div id="top">
      <Header lang={lang} onChangeLang={setLang} />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-identity">
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{copy.statusBadge}</span>
              </div>

              <div className="hero-profile-row">
                {!avatarFailed ? (
                  <div className="hero-avatar-frame">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="hero-avatar"
                      width={82}
                      height={82}
                      loading="eager"
                      decoding="async"
                      onError={() => setAvatarFailed(true)}
                    />
                    <span className="hero-avatar-online" aria-hidden="true" />
                  </div>
                ) : (
                  <div
                    className="hero-avatar hero-avatar-fallback"
                    aria-hidden="true"
                  >
                    PC
                  </div>
                )}
                <div>
                  <p className="hero-eyebrow">{copy.hero.eyebrow}</p>
                  <h1 className="hero-name">{PROFILE.name}</h1>
                </div>
              </div>

              <p className="hero-role">{copy.hero.role}</p>
              <p className="hero-lead">{copy.hero.lead}</p>

              <div className="hero-meta-grid">
                <span className="meta-chip">
                  <MapPin size={14} />
                  {copy.hero.metaLocation}
                </span>
                <span className="meta-chip">
                  <GraduationCap size={14} />
                  {copy.hero.metaEducation}
                </span>
                <span className="meta-chip">
                  <Smartphone size={14} />
                  {copy.hero.metaFocus}
                </span>
              </div>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {copy.hero.ctaProject}
                  <ArrowDownRight size={16} />
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                  {emailCopied ? copy.hero.ctaCopied : copy.hero.ctaCopyEmail}
                </button>
              </div>

              <div className="hero-social-row">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-mini"
                >
                  <Github size={14} />
                  @{PROFILE.handle}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-mini"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-mini"
                >
                  X · {PROFILE.xHandle}
                </a>
              </div>

              <p className="terminal-hint">{copy.hero.ctaTerminalHint}</p>
            </div>

            <InteractiveTerminal
              lang={lang}
              onChangeLang={setLang}
              onCopyEmail={handleCopyEmail}
            />
          </div>
        </section>

        <SlimFileWorkbench lang={lang} />
        <SkillsMatrix lang={lang} />
        <JourneyTimeline lang={lang} />
        <ContactSection
          lang={lang}
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>{copy.footer.rights} · {PROFILE.location[lang]}</span>
          <span>{copy.footer.builtWith}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
