import { Language, TIMELINE_COMMITS, UI_COPY } from '../data/content';
import { ScrollWords } from './KineticText';

interface JourneyTimelineProps {
  lang: Language;
}

export function JourneyTimeline({ lang }: JourneyTimelineProps) {
  const copy = UI_COPY[lang].journey;

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">{copy.sectionPath}</span>
          <h2 className="section-title">
            <ScrollWords text={copy.sectionTitle} />
          </h2>
        </div>

        <div className="git-timeline">
          {TIMELINE_COMMITS.map((commit) => (
            <article key={commit.hash} className="git-commit">
              <span className="git-node" aria-hidden="true" />
              <div className="git-card">
                <div className="git-meta">
                  <span className="git-hash">{commit.hash}</span>
                  {commit.branch && <span className="git-branch">{commit.branch}</span>}
                  <span className="git-date">{commit.date[lang]}</span>
                </div>

                <div className="git-heading-row">
                  <h3 className="git-title">{commit.title[lang]}</h3>
                  <span className="git-org">{commit.org[lang]}</span>
                </div>

                <p className="git-summary">{commit.summary[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
