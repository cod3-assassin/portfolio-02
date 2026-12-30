import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Home,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  Terminal,
  User,
  Wrench,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CORE_SKILLS,
  ECOSYSTEM_SKILLS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  type AvatarMode,
  type ProjectItem,
} from './data/portfolioData';
import { RobotAvatar3D } from './components/RobotAvatar3D';
import { ShellTerminal } from './components/ShellTerminal';
import { ProjectModal } from './components/ProjectModal';
import { CreamStockShowcase } from './components/CreamStockPreview';
import { OrbitPhoneShowcase } from './components/OrbitPhoneShowcase';

type ProjectFilter = 'all' | 'mobile' | 'apps' | 'viz' | 'web';

const NAV_ITEMS = [
  { id: 'hero', label: 'Deck', icon: Home },
  { id: 'terminal', label: 'Shell', icon: Terminal },
  { id: 'projects', label: 'Builds', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'dossier', label: 'Dossier', icon: User },
];

const FILTERS: Array<{ id: ProjectFilter; label: string }> = [
  { id: 'all', label: 'ALL (08)' },
  { id: 'mobile', label: 'MOBILE APPS' },
  { id: 'apps', label: 'WEB APPS' },
  { id: 'viz', label: 'VISUALIZER' },
  { id: 'web', label: 'UI & WEB' },
];

function getSocialIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('github')) return <Github size={15} />;
  if (lower.includes('linkedin')) return <Linkedin size={15} />;
  if (lower.includes('instagram')) return <Instagram size={15} />;
  return <ArrowUpRight size={15} />;
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = document.documentElement.dataset.theme;
    return saved === 'light' ? 'light' : 'dark';
  });
  const [avatarMode, setAvatarMode] = useState<AvatarMode>('optic');
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [clockText, setClockText] = useState<string>('--:--:--');

  const cliDialogRef = useRef<HTMLDialogElement | null>(null);
  const drawerDialogRef = useRef<HTMLDialogElement | null>(null);

  const creamstockProject = PROJECTS.find((p) => p.id === 'creamstock') ?? null;
  const orbitProject = PROJECTS.find((p) => p.id === 'orbit') ?? null;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  useEffect(() => {
    const tick = () => {
      setClockText(
        new Date().toLocaleTimeString('en-IN', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('wasim-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#05070B' : '#F1F5F9');
    }
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const supportsTimeline = CSS.supports('animation-timeline', 'scroll()');
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (!supportsTimeline) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        document.documentElement.style.setProperty('--scroll-progress', pct.toFixed(4));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 260);
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const dialog = cliDialogRef.current;
        if (!dialog) return;
        if (dialog.open) dialog.close();
        else dialog.showModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const dialogs = [cliDialogRef.current, drawerDialogRef.current].filter(
      (d): d is HTMLDialogElement => Boolean(d)
    );
    const cleanups = dialogs.map((dialog) => {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const jumpToSection = (id: string) => {
    if (cliDialogRef.current?.open) cliDialogRef.current.close();
    if (drawerDialogRef.current?.open) drawerDialogRef.current.close();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openResume = () => {
    window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast('Copied email to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  };

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="hud-scanlines" aria-hidden="true" />

      {/* Top HUD Bar */}
      <header className={`hud-nav ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container hud-nav-inner">
          <a href="#hero" className="brand" aria-label="WASIM.SYS home">
            <span className="brand-mark">W</span>
            <span>
              {PROFILE.callsign} <span className="brand-ver">// {PROFILE.version}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-btn"
              onClick={() => cliDialogRef.current?.showModal()}
              aria-label="Open interactive command shell"
            >
              <Terminal size={15} />
              <span>CLI</span>
              <kbd>Ctrl+K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light blueprint' : 'dark obsidian'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => drawerDialogRef.current?.showModal()}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Command Deck */}
        <section id="hero" className="hero">
          <div className="container">
            <div className="telemetry-rail" aria-hidden="true">
              <span>
                <i className="rail-dot" /> SYS_ONLINE // 0 ERRORS
              </span>
              <span>SHELL: /bin/zsh</span>
              <span>LOC: {PROFILE.coords}</span>
              <span>TIME: {clockText}</span>
            </div>

            <div className="hero-grid">
              <div>
                <div className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>USER@WASIM.SYS:~$ REACT NATIVE · MERN</span>
                </div>

                <h1 className="hero-title">
                  {PROFILE.name.split(' ')[0]}{' '}
                  <span className="accent">{PROFILE.name.split(' ')[1]}</span>
                </h1>

                <div className="role-ticker" aria-live="off">
                  <span className="role-prompt">&gt;_</span>
                  <span>
                    {PROFILE.roles[roleIndex]}
                    <span className="cursor-bar" aria-hidden="true" />
                  </span>
                </div>

                <p className="hero-lead">{PROFILE.subhead}</p>

                <div className="hero-ctas">
                  <a href="#projects" className="btn btn-primary">
                    <FolderGit2 size={16} />
                    <span>Explore Projects</span>
                  </a>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => cliDialogRef.current?.showModal()}
                  >
                    <Terminal size={16} />
                    <span>Launch Shell</span>
                  </button>
                  <a
                    href={PROFILE.resumePath}
                    download="Wasim_Shah_Resume.pdf"
                    className="btn"
                  >
                    <Download size={16} />
                    <span>Resume PDF</span>
                  </a>
                </div>

                <div className="hero-socials">
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-chip"
                    >
                      {getSocialIcon(s.label)}
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>

                <div className="stats-strip" aria-label="Developer overview metrics">
                  {PROFILE.stats.map((stat) => (
                    <div key={stat.label} className="stat-card">
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <RobotAvatar3D
                mode={avatarMode}
                onModeChange={setAvatarMode}
                isDarkTheme={theme === 'dark'}
              />
            </div>
          </div>
        </section>

        {/* 2. Interactive Shell Section */}
        <section id="terminal" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  ~/terminal $ exec --interactive
                </span>
                <h2 className="section-title">Command Deck (TTY0).</h2>
              </div>
              <p className="section-desc">
                Run real commands to inspect <code>creamstock</code> and <code>orbit</code>, list
                core skills, switch the 3D avatar HUD mode, or toggle Obsidian / Blueprint theme.
              </p>
            </div>

            <ShellTerminal
              onModeChange={setAvatarMode}
              onThemeChange={setTheme}
              onOpenResume={openResume}
              onJumpSection={jumpToSection}
            />
          </div>
        </section>

        {/* 3. Projects — Featured Spotlights + Full Archive */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  ~/projects $ ls -la --featured
                </span>
                <h2 className="section-title">Featured Deployments &amp; Archive.</h2>
              </div>

              <div className="filter-bar" role="group" aria-label="Filter projects by category">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flagship Featured Showcases */}
            <div className="spotlights-stack">
              {creamstockProject && (
                <CreamStockShowcase onInspect={() => setSelectedProject(creamstockProject)} />
              )}
              {orbitProject && (
                <OrbitPhoneShowcase onInspect={() => setSelectedProject(orbitProject)} />
              )}
            </div>

            <div className="archive-divider">
              <span>~/projects/archive $ cat index.json</span>
              <span>{filteredProjects.length} ENTRIES</span>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <div key={project.id} className="project-card-wrap">
                  <article
                    className="project-card"
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open details for ${project.title}`}
                  >
                    <div className="project-media">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          style={
                            project.id === 'orbit'
                              ? { objectFit: 'contain', background: '#08090E', padding: '1rem' }
                              : undefined
                          }
                        />
                      ) : project.id === 'gym-manager' ? (
                        <div className="gym-card-poster">
                          <span className="gym-card-badge">
                            <img src={ASSETS.gymLogo} alt="" aria-hidden="true" />
                          </span>
                          <strong>AS GYM</strong>
                          <small>React Native 0.79 · TypeScript · MMKV</small>
                        </div>
                      ) : (
                        <div className="cs-card-poster">
                          <span className="cs-card-kicker">COLD-CHAIN ERP · LIVE</span>
                          <strong>CreamStock</strong>
                          <small>creamstock.vercel.app</small>
                        </div>
                      )}

                      <div className="project-scan-line" aria-hidden="true" />

                      <div className="project-badge-row">
                        <span className="badge">{project.code}</span>
                        <span
                          className={`badge ${
                            project.status === 'LIVE' ? 'badge-live' : 'badge-app'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="project-body">
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>

                      <div className="tag-list">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-footer">
                        <span style={{ color: 'var(--cyan)' }}>Inspect dossier →</span>
                        <div className="project-links">
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-pill"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} GitHub repository`}
                            >
                              <Github size={13} />
                              <span>Code</span>
                            </a>
                          )}
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-pill"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} live deployment`}
                            >
                              <ExternalLink size={13} />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Exact Core Skills from portfolio-01 + Verified App Ecosystem */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  ~/skills $ cat core_stack.json
                </span>
                <h2 className="section-title">Loaded Skill Modules.</h2>
              </div>
              <p className="section-desc">
                Core web &amp; mobile engineering stack. Select any module to open documentation.
              </p>
            </div>

            <div className="core-skills-grid">
              {CORE_SKILLS.map((skill) => (
                <a
                  key={skill.name}
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="core-skill-card"
                  style={{ '--skill-accent': skill.accent } as React.CSSProperties}
                >
                  <div className="core-skill-top">
                    <span className="core-skill-code">{skill.code}</span>
                    <span className="core-skill-led" aria-hidden="true" />
                  </div>
                  <div className="core-skill-name">{skill.name}</div>
                  <div className="core-skill-foot">
                    <span>{skill.shortTag}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </a>
              ))}
            </div>

            <div className="ecosystem-strip hud-frame">
              <div className="ecosystem-head">
                <span className="eyebrow" style={{ fontSize: '0.72rem' }}>
                  ~/skills/ecosystem $ ls --mobile-and-build
                </span>
                <span className="kv-key">Used across Orbit, CreamStock &amp; Resume</span>
              </div>
              <div className="tag-list">
                {ECOSYSTEM_SKILLS.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eco-chip"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Operator Dossier (About + Education) */}
        <section id="dossier" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  ~/dossier $ whoami --verbose
                </span>
                <h2 className="section-title">Profile &amp; Academic Log.</h2>
              </div>
            </div>

            <div className="dossier-grid">
              <div className="hud-frame dossier-card">
                <span className="eyebrow">IDENTITY // {PROFILE.handle}</span>
                <h3
                  style={{
                    margin: '0.5rem 0 0',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                  }}
                >
                  {PROFILE.headline}
                </h3>

                <div className="kv-list">
                  <div className="kv-row">
                    <span className="kv-key">Developer</span>
                    <span className="kv-val">{PROFILE.name}</span>
                  </div>
                  <div className="kv-row">
                    <span className="kv-key">Specialization</span>
                    <span className="kv-val">{PROFILE.experience}</span>
                  </div>
                  <div className="kv-row">
                    <span className="kv-key">Base Location</span>
                    <span
                      className="kv-val"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <MapPin size={14} style={{ color: 'var(--cyan)' }} />
                      {PROFILE.location}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span className="kv-key">Comms Email</span>
                    <span className="kv-val">{PROFILE.email}</span>
                  </div>
                  <div className="kv-row">
                    <span className="kv-key">Interests</span>
                    <span className="kv-val">{PROFILE.hobbies.join(' · ')}</span>
                  </div>
                </div>

                <div className="lang-row">
                  {PROFILE.languages.map((lang) => (
                    <span key={lang.name} className="tag">
                      {lang.name}: {lang.level}
                    </span>
                  ))}
                </div>

                <div className="hero-ctas" style={{ marginTop: '1.4rem' }}>
                  <a
                    href={PROFILE.resumePath}
                    download="Wasim_Shah_Resume.pdf"
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                    <span>Download Resume</span>
                  </a>
                  <button type="button" className="btn" onClick={copyEmail}>
                    {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
                  </button>
                </div>
              </div>

              <div className="hud-frame dossier-card">
                <span className="eyebrow">EDUCATION // TIMELINE</span>
                <div className="timeline">
                  {EDUCATION.map((entry) => (
                    <div key={entry.degree} className="timeline-item">
                      <div className="timeline-meta">
                        <span>{entry.period}</span>
                        <span className="badge badge-live">{entry.score}</span>
                      </div>
                      <h3 className="timeline-degree">{entry.degree}</h3>
                      <p className="timeline-school">
                        {entry.institution} · {entry.board}
                      </p>
                      {entry.notes && <p className="timeline-notes">{entry.notes}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="brand">
              <span className="brand-mark">W</span>
              <span>
                {PROFILE.callsign} <span className="brand-ver">// {PROFILE.handle}</span>
              </span>
            </div>
            <p className="footer-copy">
              © 2026 {PROFILE.name}. Privacy-first — zero silent tracking or clipboard listeners.
            </p>
          </div>

          <div className="hero-socials" style={{ marginTop: 0 }}>
            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              <Mail size={15} />
              <span>Email</span>
            </a>
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                {getSocialIcon(s.label)}
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Mobile Quick-Dock */}
      <nav className="mobile-dock" aria-label="Mobile quick navigation">
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : undefined}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </a>
          );
        })}
        <button type="button" onClick={() => cliDialogRef.current?.showModal()}>
          <Terminal size={17} />
          <span>CLI</span>
        </button>
      </nav>

      {/* Project Case Study Native <dialog> */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Global CLI Modal (<dialog>) */}
      <dialog
        ref={cliDialogRef}
        className="hud-dialog"
        aria-labelledby="cli-dialog-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-head">
          <div>
            <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
              GLOBAL COMMAND DECK // CTRL+K
            </span>
            <h1 id="cli-dialog-title" className="dialog-title">
              Interactive Shell
            </h1>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => cliDialogRef.current?.close()}
            aria-label="Close shell modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="dialog-body" style={{ padding: 0 }}>
          <ShellTerminal
            compact
            onModeChange={(m) => {
              setAvatarMode(m);
              showToast(`Avatar switched to ${m.toUpperCase()} mode`);
            }}
            onThemeChange={(t) => {
              setTheme(t);
              showToast(`Theme switched to ${t.toUpperCase()}`);
            }}
            onOpenResume={openResume}
            onJumpSection={jumpToSection}
          />
        </div>
      </dialog>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={drawerDialogRef}
        className="drawer-dialog"
        aria-labelledby="drawer-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1
            id="drawer-title"
            style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.92rem' }}
          >
            {PROFILE.callsign} // NAV
          </h1>
          <button
            type="button"
            className="icon-btn"
            onClick={() => drawerDialogRef.current?.close()}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-links">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="drawer-link"
                onClick={() => drawerDialogRef.current?.close()}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Icon size={16} style={{ color: 'var(--cyan)' }} />
                  {item.label}
                </span>
                <ArrowUpRight size={15} />
              </a>
            );
          })}
          <a
            href={PROFILE.resumePath}
            download="Wasim_Shah_Resume.pdf"
            className="drawer-link"
            style={{ color: 'var(--emerald)' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
              <Download size={16} />
              Resume PDF
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </dialog>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}

export default App;
