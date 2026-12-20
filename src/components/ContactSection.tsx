import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/content';
import { ScrollWords } from './KineticText';

interface ContactSectionProps {
  lang: Language;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactSection({ lang, emailCopied, onCopyEmail }: ContactSectionProps) {
  const copy = UI_COPY[lang].contact;

  const socials = [
    { name: 'GitHub', href: PROFILE.githubUrl, icon: <Github size={15} /> },
    { name: 'LinkedIn', href: PROFILE.linkedinUrl, icon: <Linkedin size={15} /> },
    { name: 'X', href: PROFILE.xUrl, icon: <XIcon /> },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">{copy.sectionPath}</span>
          <h2 className="section-title">
            <ScrollWords text={copy.sectionTitle} />
          </h2>
        </div>

        <div className="contact-minimal">
          <div className="contact-email-row">
            <a href={`mailto:${PROFILE.email}`} className="contact-email-link">
              {PROFILE.email}
            </a>

            <div className="contact-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={15} />
                {copy.sendEmail}
              </a>
              <button type="button" className="btn btn-secondary" onClick={onCopyEmail}>
                {emailCopied ? <Check size={15} /> : <Copy size={15} />}
                {emailCopied ? copy.copied : copy.copyEmail}
              </button>
            </div>
          </div>

          <div className="contact-footer-row">
            <span className="contact-availability">{copy.availability}</span>

            <div className="contact-socials">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-mini"
                >
                  {item.icon}
                  <span>{item.name}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
