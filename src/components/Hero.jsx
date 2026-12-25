import { ArrowRight, Mail, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Hero({ onNotify }) {
  const handleDownloadResume = async () => {
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Vanapalli_Vijayanandha_Theerdha_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to informative placeholder message
    }

    onNotify(
      'Resume PDF not found yet. Place your resume file at public/resume.pdf to enable direct download.'
    );
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-bg-orb hero-orb-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <p className="hero-eyebrow">{personalInfo.greeting}</p>
          <h1 className="hero-name">{personalInfo.fullName}</h1>
          <h2 className="hero-role gradient-text">{personalInfo.title}</h2>
          <p className="hero-subtitle">{personalInfo.subtitle}</p>
          <p className="hero-intro">{personalInfo.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleDownloadResume}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>

          <SocialIcons onPlaceholderClick={onNotify} />
        </div>

        <div className="hero-visual">
          <div className="dev-showcase-card" aria-label="Developer profile card">
            <div className="dev-card-top">
              <div className="window-dots" aria-hidden="true">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-amber" />
                <span className="window-dot dot-green" />
              </div>
              <div className="status-chip">
                <span className="status-pulse" aria-hidden="true" />
                <span>Open to Internships</span>
              </div>
            </div>

            <div className="vt-avatar-wrap">
              <div className="vt-avatar" aria-label="Initials VT">
                {personalInfo.initials}
              </div>
              <div>
                <div className="vt-meta-title">{personalInfo.college}</div>
                <div className="vt-meta-sub">
                  {personalInfo.degree} • {personalInfo.department}
                </div>
              </div>
            </div>

            <pre className="code-snippet" aria-label="Developer profile summary in code">
              <code>
                <span className="code-kw">const</span>{' '}
                <span className="code-fn">developer</span> = {'{\n'}
                {'  '}
                <span className="code-prop">name</span>:{' '}
                <span className="code-str">&quot;V. V. Theerdha&quot;</span>,{'\n'}
                {'  '}
                <span className="code-prop">focus</span>:{' '}
                <span className="code-str">&quot;Java Full Stack Developer&quot;</span>,{'\n'}
                {'  '}
                <span className="code-prop">location</span>:{' '}
                <span className="code-str">&quot;{personalInfo.location}&quot;</span>,{'\n'}
                {'  '}
                <span className="code-prop">cgpa</span>:{' '}
                <span className="code-str">&quot;{personalInfo.cgpa}&quot;</span>
                {'\n}'};
              </code>
            </pre>

            <div className="dev-card-footer">
              <div className="mini-stat">
                <div className="mini-stat-label">Academic Batch</div>
                <div className="mini-stat-value">{personalInfo.academicDuration}</div>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-label">Current CGPA</div>
                <div className="mini-stat-value">{personalInfo.cgpa}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
