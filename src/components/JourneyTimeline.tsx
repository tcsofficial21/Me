import { GitCommitHorizontal, Terminal } from 'lucide-react';
import { Language, TIMELINE_COMMITS, UI_COPY } from '../data/content';

interface JourneyTimelineProps {
  lang: Language;
}

export function JourneyTimeline({ lang }: JourneyTimelineProps) {
  const copy = UI_COPY[lang].journey;

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">
            <Terminal size={15} />
            {copy.sectionPath}
          </span>
          <h2 className="section-title">{copy.sectionTitle}</h2>
          <p className="section-lead">{copy.sectionLead}</p>
        </div>

        <div className="git-timeline">
          {TIMELINE_COMMITS.map((commit) => (
            <article key={commit.hash} className="git-commit">
              <span className="git-node" aria-hidden="true" />
              <div className="git-card">
                <div className="git-meta">
                  <span className="git-hash">
                    <GitCommitHorizontal
                      size={14}
                      style={{ verticalAlign: '-2px', marginRight: '4px' }}
                    />
                    {commit.hash}
                  </span>
                  {commit.branch && <span className="git-branch">{commit.branch}</span>}
                  <span className="git-date">{commit.date[lang]}</span>
                </div>

                <h3 className="git-title">{commit.title[lang]}</h3>
                <p className="git-org">{commit.org[lang]}</p>
                <p className="git-summary">{commit.summary[lang]}</p>

                <ul className="git-highlights">
                  {commit.highlights[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
