import { Github, Linkedin, Code2, Mail } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

export default function SocialIcons({ onPlaceholderClick, compact = false }) {
  return (
    <div className="hero-socials" aria-label="Social and contact links">
      {socialLinks.map((item) => {
        const Icon = ICON_MAP[item.id] || Mail;

        if (item.url) {
          const isExternal = item.url.startsWith('http');
          return (
            <a
              key={item.id}
              href={item.url}
              className="social-pill"
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={item.name}
              title={item.name}
            >
              <Icon size={17} aria-hidden="true" />
              {!compact && <span>{item.name}</span>}
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            className="social-pill"
            onClick={() => onPlaceholderClick(item.placeholderNote)}
            aria-label={`${item.name} (placeholder)`}
            title={`${item.name} — URL placeholder`}
          >
            <Icon size={17} aria-hidden="true" />
            {!compact && <span>{item.name}</span>}
          </button>
        );
      })}
    </div>
  );
}
