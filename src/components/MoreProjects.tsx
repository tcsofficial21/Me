import { Gamepad2, ListTodo } from 'lucide-react';
import { Language, localize, MORE_PROJECTS, UI_COPY } from '../data/content';
import { ScrollWords } from './KineticText';

const ICONS = { tasks: ListTodo, game: Gamepad2 };

interface MoreProjectsProps {
  lang: Language;
}

export function MoreProjects({ lang }: MoreProjectsProps) {
  const copy = UI_COPY[lang].moreProjects;

  return (
    <section id="more-projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">{copy.sectionPath}</span>
          <h2 className="section-title">
            <ScrollWords text={copy.sectionTitle} />
          </h2>
        </div>

        <div className="feature-grid">
          {MORE_PROJECTS.map((project) => {
            const Icon = ICONS[project.icon];
            return (
              <article key={project.id} className="feature-card project-card">
                <div className="project-head">
                  <span className="project-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="project-title">{localize(project.name, lang)}</h3>
                    <span className="project-meta">{project.meta[lang]}</span>
                  </div>
                </div>
                <p className="feature-summary">{project.summary[lang]}</p>
                <div className="skill-tags project-tags">
                  {project.tags.map((tag) => {
                    const label = localize(tag, lang);
                    return (
                      <span key={label} className="skill-tag">
                        {label}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
