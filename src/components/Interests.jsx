import { Crown, BrainCircuit, Lightbulb, Trophy } from 'lucide-react';
import { interestsList } from '../data/portfolioData';

const INTEREST_ICONS = {
  chess: Crown,
  'logical-reasoning': BrainCircuit,
  'problem-solving': Lightbulb,
  sports: Trophy,
};

export default function Interests() {
  return (
    <section id="interests" className="section section-alt">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">07 / Beyond Code</span>
          <h2 className="section-title">Interests</h2>
          <p className="section-subtitle">
            Activities that sharpen analytical thinking, strategy, and continuous learning.
          </p>
        </div>

        <div className="interests-grid">
          {interestsList.map((interest) => {
            const Icon = INTEREST_ICONS[interest.id] || Lightbulb;
            return (
              <div key={interest.id} className="interest-card">
                <div className="interest-icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="interest-title">{interest.title}</h3>
                  <p className="interest-desc">{interest.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
