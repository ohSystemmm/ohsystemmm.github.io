import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import BannerHud from './BannerHud.jsx'
import ContactForm from './ContactForm.jsx'
import ContributionGraph from './ContributionGraph.jsx'
import { SocialGlyph } from './Icons.jsx'

function SlashTrio() {
  return (
    <span className="slash-trio" aria-hidden="true">
      <span className="slash-bar" />
      <span className="slash-bar" />
      <span className="slash-bar" />
    </span>
  )
}

export default function Home({config, activeSection, projectsTarget, projectsNavNonce, livePinned, pinnedFailed, liveRepos, contribData}) {
  const { personal, projects, about, contact } = config
  const [selectedLang, setSelectedLang] = useState('ALL')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [avatarFailed, setAvatarFailed] = useState(false)
  const projectsPaneRef = useRef(null)

  useEffect(() => {
    if (activeSection !== 'projects') {
      return
    }
    
    const container = projectsPaneRef.current
    if (!container) {
      return
    }

    if (projectsTarget === 'all') {
      const targetEl = document.getElementById('projects-all')
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      container.scrollTo({ top: 0, behavior: projectsTarget === 'pinned' ? 'smooth' : 'auto' })
    }
  }, [activeSection, projectsTarget, projectsNavNonce])

  const liveRepoMap = useMemo(() => {
    const map = {}
    if (Array.isArray(liveRepos)) {
      for (const repo of liveRepos) {
        if (repo && typeof repo.name === 'string') {
          map[repo.name.toLowerCase()] = repo
        }
      }
    }
    return map
  }, [liveRepos])

  const pinnedList = useMemo(() => {
    if (!Array.isArray(livePinned)) return []
    return livePinned.map((item) => {
      const live = liveRepoMap[item.name.toLowerCase()]
      const language = live?.language || item.language || 'CODE'
      const topics =
        Array.isArray(live?.topics) && live.topics.length > 0
          ? live.topics.slice(0, 4)
          : [language]
      return {
        id: item.name,
        title: item.name,
        language,
        status: live?.archived ? 'ARCHIVED' : 'ACTIVE',
        summary: live?.description || item.description || 'Pinned repository on GitHub.',
        tech: topics,
        url: live?.html_url || `https://github.com/${item.author || 'ohSystemmm'}/${item.name}`,
      }
    })
  }, [livePinned, liveRepoMap])

  const allPublicList = useMemo(() => {
    if (Array.isArray(liveRepos) && liveRepos.length > 0) {
      return liveRepos.filter((r) => r && r.name && r.name.toLowerCase() !== 'ohsystemmm')
        .map((r) => ({
          name: r.name,
          displayName: r.name,
          description: r.description || 'Public repository by Leonhard Fresacher.',
          language: r.language || 'OTHER',
          url: r.html_url,
          updated: r.pushed_at ? r.pushed_at.slice(0, 10) : '',
        }))
    }
    return projects.allFallback
  }, [liveRepos, projects.allFallback])

  const allLanguages = useMemo(() => {
    const unique = new Set(allPublicList.map((r) => (r.language || 'OTHER').toUpperCase()))
    return ['ALL', ...unique]
  }, [allPublicList])

  const filteredPublic = useMemo(() => {
    if (selectedLang === 'ALL') return allPublicList
    return allPublicList.filter(
      (r) => (r.language || 'OTHER').toUpperCase() === selectedLang,
    )
  }, [allPublicList, selectedLang])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <main className="view-stage home-reveal">
      {activeSection === 'home' && (
        <section id="home" className="hero-section">
          <BannerHud />
          <div className="hero-center">
            <h1 className="hero-brand">{personal.fullName}</h1>
            <div className="hero-tagline-row">
              <SlashTrio />
              <p className="hero-tagline">{personal.tagline}</p>
              <SlashTrio />
            </div>
            <p className="hero-meta-line">
              {personal.role}
            </p>
          </div>

          <div className="hero-socials-dock" aria-label="Social Links">
            {contact.socials.map((social) => {
              const isExternal = social.url.startsWith('http')
              return (
                <a key={social.id} href={social.url} className="social-icon-link" aria-label={social.label} title={`${social.label}: ${social.handle}`} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
                  <SocialGlyph id={social.id} />
                </a>
              )
            })}
          </div>
        </section>
      )}

      {activeSection === 'about' && (
        <section id="about" className="tab-view">
          <div className="tab-container">
            <div className="tab-header">
              <span className="section-path">{about.sectionLabel}</span>
              <h2 className="section-title">{about.headline}</h2>
            </div>
            <div className="about-bento">
              <div className="tab-panel bento-identity">
                <div className="panel-title-bar">
                  <span>ABOUT</span>
                </div>
                <div className="about-identity-body">
                  <div className="avatar-box" aria-label="Profile Picture">
                    {!avatarFailed && about.avatarPath ? (
                      <img src={about.avatarPath} alt={about.avatarAlt} className="avatar-img" onError={() => setAvatarFailed(true)} />
                    ) : (
                      <div className="avatar-fallback">
                        <span className="avatar-initials">LF</span>
                        <span className="avatar-path-hint">{about.avatarPath}</span>
                      </div>
                    )}
                  </div>
                  <div className="about-bio">
                    {about.bio.map((paragraph, idx) => (
                      <p key={`${idx}-${paragraph}`}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
              <aside className="tab-panel bento-telemetry" aria-label="Details">
                <div className="panel-title-bar">
                  <span>DETAILS</span>
                </div>
                <div className="specs-list">
                  {about.specs.map((spec) => (
                    <div key={spec.key} className="spec-row">
                      <span className="spec-key">{spec.key}</span>
                      <span className="spec-val">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </aside>
              <div className="tab-panel bento-focus">
                <div className="panel-title-bar">
                  <span>FOCUS AREAS</span>
                </div>
                <div className="focus-grid">
                  {about.focusAreas.map((area, idx) => (
                    <div key={`${area.code}-${idx}`} className="focus-cell">
                      <div className="focus-cell-head">
                        <span className="focus-title">{area.title}</span>
                      </div>
                      <p className="focus-detail">{area.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="tab-panel bento-skills">
                <div className="panel-title-bar">
                  <span>SKILLS</span>
                </div>
                <div className="skills-groups">
                  {about.skills.map((group, gIdx) => (
                    <div key={`${group.category}-${gIdx}`}>
                      <h3 className="skill-group-title">{group.category}</h3>
                      <div className="skill-chips">
                        {group.items.map((skill, sIdx) => (
                          <span key={`${skill}-${sIdx}`} className="skill-chip">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'projects' && (
        <section id="projects" className="tab-view projects-tab-view">
          <div ref={projectsPaneRef} className="projects-scroll-pane">
            <div className="tab-container">
              <div className="tab-header-row">
                <div className="tab-header">
                  <span className="section-path">{projects.sectionLabel}</span>
                  <h2 className="section-title">{projects.headline}</h2>
                </div>
              </div>
              <div id="projects-pinned" className="projects-subblock">
                <div className="subblock-header">
                  <span className="subblock-tag">
                    PINNED PROJECTS
                  </span>
                </div>
                {pinnedList.length > 0 ? (
                  <div className="projects-grid">
                    {pinnedList.map((project) => (
                      <article key={project.id} className="project-card">
                        <div>
                          <div className="project-card-top">
                            <span className="project-addr">
                              {project.language.toUpperCase()}
                            </span>
                            <div className="project-meta-badges">
                              <span className={`project-status ${project.status === 'ARCHIVED' ? 'is-archived' : ''}`}>
                                {project.status}
                              </span>
                            </div>
                          </div>
                          <h3 className="project-title">{project.title}</h3>
                          <p className="project-summary">{project.summary}</p>
                        </div>

                        <div className="project-card-footer">
                          <div className="project-tech-list">
                            {project.tech.map((item) => (
                              <span key={item} className="tech-tag">
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="project-links">
                            <a href={project.url} className="project-link" target="_blank" rel="noopener noreferrer">
                              <span>CODE</span>
                              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="tab-panel">
                    <p className="projects-status-msg">
                      {pinnedFailed ? 'Could not load pinned projects from GitHub right now.' : livePinned === null ? 'Loading pinned projects from GitHub...' : 'No pinned projects found on GitHub.'}
                    </p>
                  </div>
                )}
              </div>

              <ContributionGraph data={contribData} fallback={projects.contributions} />

              <div id="projects-all" className="projects-subblock">
                <div className="subblock-header-row">
                  <div className="subblock-header">
                    <span className="subblock-tag">ALL PUBLIC PROJECTS ({filteredPublic.length})</span>
                  </div>

                  <div className="filter-bar" role="group" aria-label="Filter public repositories by language">
                    {allLanguages.map((lang) => (
                      <button key={lang} type="button" className={`filter-btn ${selectedLang === lang ? 'is-active' : ''}`} onClick={() => setSelectedLang(lang)}>
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="repo-ledger">
                  {filteredPublic.map((repo, idx) => (
                    <a key={repo.name} href={repo.url} className="repo-ledger-row" target="_blank" rel="noopener noreferrer">
                      <div className="repo-ledger-main">
                        <span className="repo-idx">
                          {String(idx).padStart(2, '0')}
                        </span>
                        <span className="repo-name">{repo.displayName}</span>
                      </div>

                      <p className="repo-desc">{repo.description}</p>
                      <div className="repo-ledger-meta">
                        {repo.updated && <span>{repo.updated}</span>}
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'contact' && (
        <section id="contact" className="tab-view">
          <div className="tab-container">
            <div className="tab-header">
              <span className="section-path">{contact.sectionLabel}</span>
              <h2 className="section-title">{contact.headline}</h2>
            </div>

            <div className="contact-bento">
              <div className="tab-panel bento-contact-form">
                <ContactForm recipientName={personal.fullName} recipientEmail={contact.email} formEndpoint={contact.formEndpoint} />
              </div>

              <div className="tab-panel bento-contact-direct">
                <div className="panel-title-bar">
                  <span>EMAIL</span>
                </div>
                <p className="contact-copy">{contact.description}</p>
                <div className="contact-email-box">
                  <span className="contact-email-text">{contact.email}</span>
                  <button type="button"  className="copy-btn" onClick={handleCopyEmail}>{copiedEmail ? 'COPIED' : 'COPY'}</button>
                </div>
              </div>

              <div className="tab-panel bento-contact-channels">
                <div className="panel-title-bar">
                  <span>SOCIALS</span>
                </div>
                <div className="contact-channels">
                  {contact.socials.map((social) => {
                    const isExternal = social.url.startsWith('http')
                    return (
                      <a key={social.id} href={social.url} className="channel-row" target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
                        <span className="channel-left">
                          <SocialGlyph id={social.id} />
                          <span className="channel-label">{social.label}</span>
                        </span>
                        <span className="channel-handle">{social.handle}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
