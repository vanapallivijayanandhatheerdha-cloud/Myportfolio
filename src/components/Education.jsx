import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">02 / Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Strong academic foundation in Computer Science and Engineering with consistent
            performance across secondary and undergraduate studies.
          </p>
        </div>

        <div className="timeline">
          {educationList.map((edu) => (
            <article key={edu.id} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-top">
                <div>
                  <h3 className="timeline-degree">{edu.degree}</h3>
                  <p className="timeline-stream">{edu.stream}</p>
                </div>
                <span className="timeline-date">{edu.duration}</span>
              </div>

              <p className="timeline-institution">{edu.institution}</p>

              <div className="timeline-meta">
                <span className="metric-badge">
                  <GraduationCap size={15} aria-hidden="true" />
                  <span>
                    {edu.metricLabel}: {edu.metricValue}
                  </span>
                </span>
                <span>{edu.boardOrUniversity}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
