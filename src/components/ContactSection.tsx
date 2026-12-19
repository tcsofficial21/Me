import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/content';

interface ContactSectionProps {
  lang: Language;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactSection({ lang, emailCopied, onCopyEmail }: ContactSectionProps) {
  const copy = UI_COPY[lang].contact;

  const channels = [
    {
      name: 'GitHub',
      handle: `@${PROFILE.handle}`,
      href: PROFILE.githubUrl,
      icon: <Github size={17} />,
    },
    {
      name: 'LinkedIn',
      handle: 'paul-cespedes-563152333',
      href: PROFILE.linkedinUrl,
      icon: <Linkedin size={17} />,
    },
    {
      name: 'X (Twitter)',
      handle: PROFILE.xHandle,
      href: PROFILE.xUrl,
      icon: <XIcon />,
    },
    {
      name: 'SlimFile Privacy Portal',
      handle: 'tcsofficial21.github.io',
      href: PROFILE.slimfilePrivacyUrl,
      icon: <Globe size={17} />,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">
            <Terminal size={15} />
            {copy.sectionPath}
          </span>
          <h2 className="section-title">{copy.sectionTitle}</h2>
          <p className="section-lead">{copy.sectionLead}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <span className="contact-label">{copy.primaryCardLabel}</span>
            <div className="contact-email-box">{PROFILE.email}</div>

            <div className="hero-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={16} />
                {copy.sendEmail}
              </a>
              <button type="button" className="btn btn-secondary" onClick={onCopyEmail}>
                {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                {emailCopied ? copy.copied : copy.copyEmail}
              </button>
            </div>

            <p className="contact-availability">
              <MapPin size={15} style={{ color: 'var(--accent-emerald-bright)' }} />
              {copy.availabilityLine}
            </p>
          </div>

          <div className="contact-card">
            <span className="contact-label">{copy.channelsTitle}</span>
            <div className="channels-list">
              {channels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <div className="channel-left">
                    <span className="channel-icon">{channel.icon}</span>
                    <div>
                      <span className="channel-name">{channel.name}</span>
                      <span className="channel-handle">{channel.handle}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
