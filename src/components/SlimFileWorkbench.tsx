import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  Folder,
  FolderOpen,
  Github,
  ShieldCheck,
} from 'lucide-react';
import {
  Language,
  localize,
  PROFILE,
  SLIMFILE_ARCH,
  SLIMFILE_COMMANDS,
  SLIMFILE_FEATURES,
  SLIMFILE_SCREENSHOTS,
  SLIMFILE_STACK_ROWS,
  UI_COPY,
} from '../data/content';
import { ScrollWords } from './KineticText';

type WorkbenchTab = 'overview' | 'architecture' | 'stack';

interface SlimFileWorkbenchProps {
  lang: Language;
}

export function SlimFileWorkbench({ lang }: SlimFileWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('overview');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(SLIMFILE_ARCH[5].id);
  const [copied, setCopied] = useState(false);

  const copy = UI_COPY[lang].projects;
  const selectedNode =
    SLIMFILE_ARCH.find((node) => node.id === selectedNodeId) ?? SLIMFILE_ARCH[0];

  const handleCopyCommands = async () => {
    try {
      await navigator.clipboard.writeText(SLIMFILE_COMMANDS.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">{copy.sectionPath}</span>
          <h2 className="section-title">
            <ScrollWords text={copy.sectionTitle} />
          </h2>
        </div>

        <article className="workbench">
          <div className="workbench-top">
            <div className="workbench-headline-row">
              <div className="workbench-title-group">
                <div className="workbench-title-line">
                  <span className="slimfile-mark">
                    <img
                      src={PROFILE.slimfileIconUrl}
                      alt="SlimFile"
                      className="slimfile-icon-img"
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <h3 className="workbench-title">SlimFile</h3>
                  <span className="badge badge-emerald">{copy.localBadge}</span>
                  <span className="badge badge-cyan">{copy.statusBeta}</span>
                </div>
                <p className="workbench-desc">{copy.slimfileTagline}</p>
              </div>

              <a
                href={PROFILE.slimfilePrivacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <ShieldCheck size={15} />
                {copy.privacyLinkLabel}
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="metrics-strip">
              {copy.stats.map((stat) => (
                <div key={stat.label} className="metric-box">
                  <span className="metric-label">{stat.label}</span>
                  <span className="metric-value">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="screens-strip">
            {SLIMFILE_SCREENSHOTS.map((shot) => (
              <figure key={shot.src} className="screen-shot">
                <img
                  src={shot.src}
                  alt={`SlimFile · ${shot.label[lang]}`}
                  width={540}
                  height={1180}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{shot.label[lang]}</figcaption>
              </figure>
            ))}
          </div>

          <div className="workbench-tabs" role="tablist" aria-label="SlimFile details">
            {(
              [
                ['overview', copy.tabs.overview],
                ['architecture', copy.tabs.architecture],
                ['stack', copy.tabs.stack],
              ] as [WorkbenchTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`tab-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="workbench-panel" role="tabpanel">
            {activeTab === 'overview' && (
              <div className="feature-grid">
                {SLIMFILE_FEATURES.map((feature) => (
                  <div key={feature.id} className="feature-card">
                    <span className="feature-code">{feature.code}</span>
                    <h4 className="feature-title">{feature.title[lang]}</h4>
                    <p className="feature-summary">{feature.summary[lang]}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="arch-layout">
                <div className="arch-tree" role="listbox" aria-label="SlimFile directory tree">
                  {SLIMFILE_ARCH.map((node) => {
                    const isActive = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`arch-node-btn ${isActive ? 'active' : ''}`}
                        style={{ paddingLeft: node.depth === 1 ? '22px' : '10px' }}
                        onClick={() => setSelectedNodeId(node.id)}
                      >
                        <span className="arch-node-left">
                          {node.kind === 'folder' ? (
                            isActive ? (
                              <FolderOpen size={14} />
                            ) : (
                              <Folder size={14} />
                            )
                          ) : (
                            <FileCode2 size={14} />
                          )}
                          <span>{node.name}</span>
                        </span>
                        <span className="arch-node-tag">{node.tag}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="arch-inspector">
                  <span className="inspector-label">{copy.archSelectedLabel}</span>
                  <h4 className="inspector-path">{selectedNode.path}</h4>
                  <p className="inspector-summary">{selectedNode.summary[lang]}</p>

                  {selectedNode.items && (
                    <div className="inspector-chips">
                      {selectedNode.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'stack' && (
              <div>
                <div className="stack-table-wrap">
                  <table className="stack-table">
                    <tbody>
                      {SLIMFILE_STACK_ROWS.map((row) => (
                        <tr key={row.layer.en}>
                          <th scope="row">{row.layer[lang]}</th>
                          <td>{localize(row.tech, lang)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="cmd-box">
                  <div className="cmd-box-head">
                    <span className="cmd-box-title">{copy.qaLabel}</span>
                    <button type="button" className="cmd-copy-btn" onClick={handleCopyCommands}>
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      {copied ? copy.copiedCmd : copy.copyCmd}
                    </button>
                  </div>
                  <pre className="cmd-code">
                    {SLIMFILE_COMMANDS.map((cmd) => `$ ${cmd}`).join('\n')}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </article>

        <a
          href={PROFILE.slimfileRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-strip"
        >
          <span className="repo-strip-left">
            <Github size={15} />
            <strong>{copy.publicRepoLabel}</strong>
            <span className="repo-strip-desc">{copy.publicRepoDesc}</span>
          </span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
