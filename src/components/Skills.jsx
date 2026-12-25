import { Code, Layout, Database, Cpu } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code,
  frontend: Layout,
  database: Database,
  concepts: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">03 / Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core programming languages, frontend technologies, database skills, and foundational
            computer science concepts.
          </p>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            return (
              <div key={category.id} className="skill-category-card">
                <div className="skill-category-head">
                  <div className="skill-cat-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="skill-cat-title">{category.category}</h3>
                </div>

                <div className="skill-items">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-pill-card">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-tag">{skill.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
