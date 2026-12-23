import { useCallback, useEffect, useState } from 'react';
import { ArrowDownRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { Header } from './components/Header';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { SlimFileWorkbench } from './components/SlimFileWorkbench';
import { MoreProjects } from './components/MoreProjects';
import { SkillsMatrix } from './components/SkillsMatrix';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ContactSection } from './components/ContactSection';
import { SplitLetters, TypewriterRoles } from './components/KineticText';
import { CursorParticles } from './components/CursorParticles';
import { Language, PROFILE, UI_COPY } from './data/content';

const STORAGE_KEY = 'paul-portfolio-lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  // First visit: follow the browser's preferred language, falling back to English.
  const preferred = navigator.languages
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find((code) => code === 'es' || code === 'en');
  return preferred === 'es' ? 'es' : 'en';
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
        ? 'Paul Cespedes — Ing. de Software & Mobile Dev'
        : 'Paul Cespedes — Software Eng. & Mobile Dev';
  }, [lang]);

  // Only an explicit choice is stored, so a detected language is never locked in.
  const handleChangeLang = useCallback((next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <div id="top" className="app-shell">
      <CursorParticles />
      <Header lang={lang} onChangeLang={handleChangeLang} />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-identity">
              <div className="hero-profile-row">
                {!avatarFailed ? (
                  <div className="hero-avatar-frame">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="hero-avatar"
                      width={116}
                      height={116}
                      loading="eager"
                      decoding="async"
                      onError={() => setAvatarFailed(true)}
                    />
                    <span className="hero-avatar-online" aria-hidden="true" />
                  </div>
                ) : (
                  <div className="hero-avatar-fallback" aria-hidden="true">
                    PC
                  </div>
                )}

                <div className="hero-title-stack">
                  <span className="status-pill">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{copy.hero.pill}</span>
                  </span>
                  <h1 className="hero-name">
                    <SplitLetters text={PROFILE.name} stepMs={34} />
                  </h1>
                </div>
              </div>

              <p className="hero-role">
                <TypewriterRoles phrases={copy.hero.roles} />
              </p>

              <p className="hero-lead">{copy.hero.lead}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {copy.hero.ctaProject}
                  <ArrowDownRight size={15} />
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                  {emailCopied ? copy.hero.ctaCopied : copy.hero.ctaCopyEmail}
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="X"
                  title="X"
                >
                  <span className="x-glyph" aria-hidden="true">
                    𝕏
                  </span>
                </a>
              </div>
            </div>

            <InteractiveTerminal
              lang={lang}
              onChangeLang={handleChangeLang}
              onCopyEmail={handleCopyEmail}
            />
          </div>
        </section>

        <section className="manifesto-band" aria-label="Statement">
          <div className="container">
            <p className="manifesto-text">{copy.manifesto}</p>
          </div>
        </section>

        <SlimFileWorkbench lang={lang} />
        <MoreProjects lang={lang} />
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
          <span>{copy.footer.rights}</span>
          <span>{copy.footer.stack}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
