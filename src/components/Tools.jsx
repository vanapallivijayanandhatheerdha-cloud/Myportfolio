import { Terminal, Send, GitBranch, Github } from 'lucide-react';
import { toolsList } from '../data/portfolioData';

const TOOL_ICONS = {
  vscode: Terminal,
  postman: Send,
  git: GitBranch,
  github: Github,
};

export default function Tools() {
  return (
    <section id="tools" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">04 / Development Environment</span>
          <h2 className="section-title">Tools &amp; Workflow</h2>
          <p className="section-subtitle">
            Everyday tools used for writing clean code, testing APIs, and managing version control.
          </p>
        </div>

        <div className="tools-grid">
          {toolsList.map((tool) => {
            const Icon = TOOL_ICONS[tool.id] || Terminal;
            return (
              <div key={tool.id} className="tool-card">
                <div className="tool-icon-box" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="tool-name">{tool.name}</h3>
                  <p className="tool-role">{tool.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
