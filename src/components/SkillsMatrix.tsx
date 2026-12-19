import { Terminal } from 'lucide-react';
import { Language, SKILL_GROUPS, UI_COPY } from '../data/content';

interface SkillsMatrixProps {
  lang: Language;
}

export function SkillsMatrix({ lang }: SkillsMatrixProps) {
  const copy = UI_COPY[lang].stack;

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">
            <Terminal size={15} />
            {copy.sectionPath}
          </span>
          <h2 className="section-title">{copy.sectionTitle}</h2>
          <p className="section-lead">{copy.sectionLead}</p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-card">
              <div className="skill-card-top">
                <span className="skill-index">{group.index} //</span>
                <span className="skill-cmd">$ {group.command}</span>
              </div>
              <h3 className="skill-title">{group.title[lang]}</h3>
              <p className="skill-desc">{group.description[lang]}</p>
              <div className="skill-tags">
                {group.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
