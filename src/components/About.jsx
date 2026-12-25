import { GraduationCap, Building2, Award, MapPin, Target } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolioData';

const INFO_ICONS = {
  Education: GraduationCap,
  College: Building2,
  CGPA: Award,
  Location: MapPin,
  'Career Goal': Target,
};

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">01 / Introduction</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="objective-box">
              <div className="objective-label">Career Objective</div>
              <p>{personalInfo.careerObjective}</p>
            </div>
          </div>

          <div className="about-info-grid">
            {aboutContent.infoCards.map((item) => {
              const Icon = INFO_ICONS[item.label] || Target;
              return (
                <div key={item.label} className="info-card">
                  <div className="info-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="info-label">{item.label}</div>
                    <div className="info-value">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
