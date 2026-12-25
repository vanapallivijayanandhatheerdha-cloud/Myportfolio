import { Award, Calendar, CheckCircle } from 'lucide-react';
import { certificationsList } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">06 / Credentials</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Verified coursework and technical certifications in algorithms, digital engineering,
            and operating systems.
          </p>
        </div>

        <div className="certs-grid">
          {certificationsList.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-top">
                <div className="cert-icon" aria-hidden="true">
                  <Award size={22} />
                </div>
                {cert.category && <span className="cert-badge">{cert.category}</span>}
              </div>

              <div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-provider">{cert.provider}</p>
              </div>

              <div className="cert-meta">
                {cert.date && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={14} aria-hidden="true" />
                    <span>{cert.date}</span>
                  </span>
                )}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <CheckCircle size={14} aria-hidden="true" />
                  <span>Score: {cert.score}</span>
                </span>
              </div>

              {cert.extra && <p className="cert-extra">{cert.extra}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
