import { Language, localize, SKILL_GROUPS, UI_COPY } from '../data/content';
import { ScrollWords } from './KineticText';

interface SkillsMatrixProps {
  lang: Language;
}

export function SkillsMatrix({ lang }: SkillsMatrixProps) {
  const copy = UI_COPY[lang].stack;

  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">{copy.sectionPath}</span>
          <h2 className="section-title">
            <ScrollWords text={copy.sectionTitle} />
          </h2>
        </div>

        <div className="skills-list">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="skill-row">
              <div className="skill-row-head">
                <span className="skill-index">{group.index}</span>
                <h3 className="skill-title">{group.title[lang]}</h3>
              </div>
              <div className="skill-tags">
                {group.tags.map((tag) => {
                  const label = localize(tag, lang);
                  return (
                    <span key={label} className="skill-tag">
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
