import { Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import SocialIcons from './SocialIcons';

export default function Footer({ onNotify }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">{personalInfo.fullName}</div>
            <div className="footer-brand-role">{personalInfo.title}</div>
            <a href={`mailto:${personalInfo.email}`} className="footer-email">
              <Mail size={15} aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <nav className="footer-nav" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <SocialIcons onPlaceholderClick={onNotify} compact />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Vanapalli Vijayanandha Theerdha. All Rights Reserved.</p>
          <a href="#home">Back to top &uarr;</a>
        </div>
      </div>
    </footer>
  );
}
