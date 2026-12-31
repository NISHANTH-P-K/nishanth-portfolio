import { useEffect, useState } from 'react';
import './App.css';
import {
  achievements,
  certifications,
  codingProfiles,
  education,
  highlights,
  profile,
  projects,
  skillGroups,
} from './data/resume';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  GraduationIcon,
  MailIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  SunIcon,
  TrophyIcon,
} from './components/Icons';

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const PROJECT_CATEGORIES = ['All', 'AI / ML', 'Full-Stack'];
const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio-shell">
      <div className="bg-glow" aria-hidden="true" />

      <header className="navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#top" className="brand">
              <span className="brand-mark">{profile.initials}</span>
              <span>{profile.name}</span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>

              <button
                type="button"
                className="icon-btn mobile-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="mobile-menu" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <span>B.E. CSE (AI &amp; ML) &bull; Open to Opportunities</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
            </h1>

            <p className="hero-subtitle">{profile.subheadline}</p>
            <p className="hero-objective">{profile.objective}</p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                <MailIcon />
                <span>Get in Touch</span>
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
            </div>

            <div className="metrics-grid">
              {highlights.map((item) => (
                <div key={item.label} className="metric-card">
                  <div className="metric-value">{item.value}</div>
                  <div className="metric-label">{item.label}</div>
                  <div className="metric-detail">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-kicker">Featured Work</div>
                <h2 className="section-title">Projects</h2>
              </div>

              <div className="filter-group" role="tablist" aria-label="Filter projects">
                {PROJECT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-meta">
                    <span className="category-tag">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <ul className="project-points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="tech-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Coding Profiles */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-kicker">Technical Stack</div>
                <h2 className="section-title">Skills &amp; Coding Profiles</h2>
              </div>
            </div>

            <div className="skills-layout">
              <div className="skills-grid">
                {skillGroups.map((group) => (
                  <div key={group.title} className="card">
                    <h3 className="card-title">
                      <CodeIcon />
                      <span>{group.title}</span>
                    </h3>
                    <div className="tech-list">
                      {group.items.map((skill) => (
                        <span key={skill} className="pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="coding-stack">
                {codingProfiles.map((cp) => (
                  <a
                    key={cp.platform}
                    href={cp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="profile-link-card"
                  >
                    <div className="profile-link-top">
                      <h3>{cp.platform}</h3>
                      <ArrowUpRightIcon />
                    </div>
                    <div className="profile-stat">{cp.stat}</div>
                    <p className="profile-desc">{cp.description}</p>
                  </a>
                ))}

                <div className="card">
                  <h3 className="card-title">Languages Spoken</h3>
                  <div className="tech-list">
                    {profile.languages.map((lang) => (
                      <span key={lang} className="pill">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="section">
          <div className="container">
            <div className="two-col">
              <div>
                <div className="section-header">
                  <div>
                    <div className="section-kicker">Academic Background</div>
                    <h2 className="section-title">Education</h2>
                  </div>
                </div>

                <div className="timeline">
                  {education.map((item) => (
                    <div key={`${item.institution}-${item.period}`} className="timeline-item">
                      <div className="timeline-top">
                        <h3 className="card-title" style={{ marginBottom: 0 }}>
                          <GraduationIcon />
                          <span>{item.institution}</span>
                        </h3>
                        <span className="timeline-period">{item.period}</span>
                      </div>
                      <p className="timeline-degree">{item.degree}</p>
                      <span className="timeline-score">{item.score}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="section-header">
                  <div>
                    <div className="section-kicker">Verified Learning</div>
                    <h2 className="section-title">Certifications</h2>
                  </div>
                </div>

                <div className="cert-list">
                  {certifications.map((cert) => (
                    <div key={`${cert.title}-${cert.issuer}`} className="cert-item">
                      <div>
                        <div className="cert-title">{cert.title}</div>
                        <div className="cert-issuer">{cert.issuer}</div>
                      </div>
                      <span className="cert-year">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-kicker">Hackathons &amp; Competitions</div>
                <h2 className="section-title">Achievements</h2>
              </div>
            </div>

            <div className="achievements-grid">
              {achievements.map((item) => (
                <div key={`${item.title}-${item.venue}`} className="achievement-card">
                  <span className="achievement-badge">
                    <TrophyIcon />
                    <span>{item.badge}</span>
                  </span>
                  <h3>{item.title}</h3>
                  <p className="achievement-venue">{item.venue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-kicker">Let&apos;s Connect</div>
                <h2 className="section-title">Contact Me</h2>
              </div>
            </div>

            <div className="contact-grid">
              <div>
                <p>
                  Interested in collaborating on software engineering, full-stack
                  development, or AI/ML projects? Reach out directly via email or phone,
                  or send a quick message using the form.
                </p>

                <div className="contact-items">
                  <div className="contact-row">
                    <div className="contact-row-left">
                      <MailIcon />
                      <div>
                        <div className="contact-row-label">Email</div>
                        <a href={`mailto:${profile.email}`} className="contact-row-value">
                          {profile.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopy(profile.email, 'email')}
                    >
                      {copiedField === 'email' ? <CheckIcon /> : <CopyIcon />}
                      <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="contact-row">
                    <div className="contact-row-left">
                      <PhoneIcon />
                      <div>
                        <div className="contact-row-label">Phone</div>
                        <a href={`tel:${profile.phone}`} className="contact-row-value">
                          {profile.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopy(profile.phone, 'phone')}
                    >
                      {copiedField === 'phone' ? <CheckIcon /> : <CopyIcon />}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <form className="card contact-form" onSubmit={handleContactSubmit}>
                <div className="field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Jane Doe"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="jane@example.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    placeholder="Tell me about your project or opportunity..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  <MailIcon />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <span>&copy; {CURRENT_YEAR} {profile.name}. Built with React &amp; Vite.</span>
            <div className="footer-links">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
