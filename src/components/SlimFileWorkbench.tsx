import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileCode2,
  Folder,
  FolderOpen,
  Github,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import {
  Language,
  PROFILE,
  SLIMFILE_ARCH,
  SLIMFILE_EAS_COMMANDS,
  SLIMFILE_FEATURES,
  SLIMFILE_QA_COMMANDS,
  SLIMFILE_STACK_ROWS,
  UI_COPY,
} from '../data/content';

type WorkbenchTab = 'overview' | 'architecture' | 'stack' | 'security';

interface SlimFileWorkbenchProps {
  lang: Language;
}

export function SlimFileWorkbench({ lang }: SlimFileWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('overview');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(SLIMFILE_ARCH[7].id);
  const [copiedBlock, setCopiedBlock] = useState<'qa' | 'eas' | null>(null);

  const copy = UI_COPY[lang].projects;
  const selectedNode =
    SLIMFILE_ARCH.find((node) => node.id === selectedNodeId) ?? SLIMFILE_ARCH[0];

  const handleCopyCommands = async (block: 'qa' | 'eas', commands: string[]) => {
    try {
      await navigator.clipboard.writeText(commands.join('\n'));
      setCopiedBlock(block);
      window.setTimeout(() => setCopiedBlock(null), 1800);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-cmd">
            <Terminal size={15} />
            {copy.sectionPath}
          </span>
          <h2 className="section-title">{copy.sectionTitle}</h2>
          <p className="section-lead">{copy.sectionLead}</p>
        </div>

        <article className="workbench">
          <div className="workbench-top">
            <div className="workbench-badges">
              <span className="badge badge-emerald">{copy.flagshipBadge}</span>
              <span className="badge badge-cyan">
                <Smartphone size={12} />
                {copy.statusBeta}
              </span>
              <span className="badge badge-amber">
                <Lock size={12} />
                {copy.privateBadge}
              </span>
              <span className="badge">com.mainswift.slimfile</span>
            </div>

            <div className="workbench-headline-row">
              <div className="workbench-title-group">
                <h3 className="workbench-title">
                  <span className="slimfile-mark" aria-hidden="true">
                    <Layers size={20} />
                  </span>
                  SlimFile
                </h3>
                <p className="workbench-tagline">{copy.slimfileTagline}</p>
                <p className="workbench-desc">{copy.slimfileDescription}</p>
              </div>

              <a
                href={PROFILE.slimfilePrivacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ShieldCheck size={16} />
                {copy.privacyLinkLabel}
                <ExternalLink size={14} />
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

          <div className="workbench-tabs" role="tablist" aria-label="SlimFile engineering details">
            {(
              [
                ['overview', copy.tabs.overview],
                ['architecture', copy.tabs.architecture],
                ['stack', copy.tabs.stack],
                ['security', copy.tabs.security],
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
                    <div className="tag-row">
                      {feature.metrics[lang].map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div>
                <p className="arch-hint">{copy.archHint}</p>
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
                          style={{ paddingLeft: node.depth === 1 ? '24px' : '10px' }}
                          onClick={() => setSelectedNodeId(node.id)}
                        >
                          <span className="arch-node-left">
                            {node.kind === 'folder' ? (
                              isActive ? (
                                <FolderOpen size={15} />
                              ) : (
                                <Folder size={15} />
                              )
                            ) : (
                              <FileCode2 size={15} />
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
                      <>
                        <span className="inspector-list-title">{copy.archIncludesLabel}</span>
                        <div className="inspector-chips">
                          {selectedNode.items.map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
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
                          <td>{row.tech}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="commands-grid">
                  <div className="cmd-box">
                    <div className="cmd-box-head">
                      <span className="cmd-box-title">{copy.qaTitle}</span>
                      <button
                        type="button"
                        className="cmd-copy-btn"
                        onClick={() => handleCopyCommands('qa', SLIMFILE_QA_COMMANDS)}
                      >
                        {copiedBlock === 'qa' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedBlock === 'qa' ? copy.copiedCmd : copy.copyCmd}
                      </button>
                    </div>
                    <pre className="cmd-code">
                      {SLIMFILE_QA_COMMANDS.map((cmd) => `$ ${cmd}`).join('\n')}
                    </pre>
                  </div>

                  <div className="cmd-box">
                    <div className="cmd-box-head">
                      <span className="cmd-box-title">{copy.easTitle}</span>
                      <button
                        type="button"
                        className="cmd-copy-btn"
                        onClick={() => handleCopyCommands('eas', SLIMFILE_EAS_COMMANDS)}
                      >
                        {copiedBlock === 'eas' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedBlock === 'eas' ? copy.copiedCmd : copy.copyCmd}
                      </button>
                    </div>
                    <pre className="cmd-code">
                      {SLIMFILE_EAS_COMMANDS.map((cmd) => `$ ${cmd}`).join('\n')}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <div className="security-grid">
                  {copy.securityPillars.map((pillar) => (
                    <div key={pillar.title} className="security-card">
                      <div className="security-card-head">
                        <ShieldCheck size={16} />
                        <span>{pillar.title}</span>
                      </div>
                      <p>{pillar.detail}</p>
                    </div>
                  ))}
                </div>

                <a
                  href={PROFILE.slimfilePrivacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {copy.privacyLinkLabel}
                  <ExternalLink size={15} />
                </a>
              </div>
            )}
          </div>
        </article>

        <div className="secondary-projects">
          <article className="subproject-card">
            <div className="workbench-badges">
              <span className="badge badge-emerald">{copy.secondaryRepoBadge}</span>
              <span className="badge">HTML · CSS</span>
            </div>
            <h3 className="subproject-title">{copy.secondaryTitle}</h3>
            <p className="subproject-desc">{copy.secondaryDesc}</p>
            <div className="subproject-links">
              <a
                href={PROFILE.slimfilePrivacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {copy.secondaryLive}
                <ExternalLink size={14} />
              </a>
              <a
                href={PROFILE.slimfileRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={15} />
                {copy.secondarySource}
              </a>
            </div>
          </article>

          <article className="subproject-card">
            <div className="workbench-badges">
              <span className="badge badge-amber">
                <Lock size={12} />
                {copy.privateBadge}
              </span>
              <span className="badge">C++ · Python · AI</span>
            </div>
            <h3 className="subproject-title">{copy.roadmapTitle}</h3>
            <p className="subproject-desc">{copy.roadmapDesc}</p>
            <div className="tag-row">
              <span className="tag">UCSUR · 5.º Ciclo</span>
              <span className="tag">C++</span>
              <span className="tag">Python</span>
              <span className="tag">Google Workspace</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
