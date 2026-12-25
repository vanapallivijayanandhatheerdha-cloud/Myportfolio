import {
  ShoppingBag,
  ShieldAlert,
  BookOpen,
  CheckCircle2,
  Github,
  ExternalLink,
  FolderGit2,
} from 'lucide-react';
import { projectsList } from '../data/portfolioData';

const PROJECT_THEME_ICONS = {
  ecommerce: ShoppingBag,
  iot: ShieldAlert,
  library: BookOpen,
};

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">05 / Selected Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Practical applications spanning responsive web development, IoT hardware integration,
            and full-stack management systems.
          </p>
        </div>

        <div className="projects-grid">
          {projectsList.map((project) => {
            const Icon = PROJECT_THEME_ICONS[project.theme] || FolderGit2;

            return (
              <article key={project.id} className="project-card">
                <div
                  className={`project-illustration illustration-${project.theme}`}
                  aria-hidden="true"
                >
                  <div className="illus-top-bar">
                    <div className="window-dots">
                      <span className="window-dot dot-red" />
                      <span className="window-dot dot-amber" />
                      <span className="window-dot dot-green" />
                    </div>
                    <span className="illus-date">{project.date}</span>
                  </div>

                  <div className="illus-mockup">
                    <div className="illus-bars">
                      <span className="illus-bar" style={{ height: '24px' }} />
                      <span className="illus-bar" style={{ height: '38px' }} />
                      <span className="illus-bar" style={{ height: '28px' }} />
                      <span className="illus-bar" style={{ height: '46px' }} />
                    </div>
                    <div className="illus-icon-badge">
                      <Icon size={24} />
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.name}</h3>

                  <div className="project-stack" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <div>
                    <div className="project-features-title">Key Features</div>
                    <ul className="project-features">
                      {project.features.map((feature) => (
                        <li key={feature} className="project-feature-item">
                          <CheckCircle2
                            size={14}
                            className="feature-check"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-footer">
                    {project.githubUrl || project.liveUrl ? (
                      <>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            className="btn btn-secondary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github size={16} aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            className="btn btn-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink size={16} aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </>
                    ) : (
                      <span className="project-status-note">
                        <FolderGit2 size={15} aria-hidden="true" />
                        <span>Repository &amp; live links available upon request</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
