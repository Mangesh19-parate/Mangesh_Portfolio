import { useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function ResumeModal({ isOpen, onClose }) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`resume-overlay ${theme}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Mangesh Parate Resume"
    >
      <div className="resume-modal">
        <div className="resume-head">
          <div>
            <h2 className="resume-name">{PROFILE.name}</h2>
            <p className="resume-title">{PROFILE.title}</p>
            <div className="resume-contacts">
              <a className="resume-contact" href={PROFILE.telHref}>
                <Phone size={12} /> {PROFILE.phone}
              </a>
              <a className="resume-contact" href={`mailto:${PROFILE.email}`}>
                <Mail size={12} /> {PROFILE.email}
              </a>
              <span className="resume-contact">
                <MapPin size={12} /> {PROFILE.location}
              </span>
              <a
                className="resume-contact"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={12} /> LinkedIn
              </a>
              <a
                className="resume-contact"
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={12} /> GitHub
              </a>
            </div>
          </div>

          <div className="resume-head-actions">
            <button className="resume-download" onClick={() => window.print()}>
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button className="resume-close" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-body">
          <div className="resume-section">
            <h3>Professional Summary</h3>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, opacity: 0.9 }}>
              B.Tech IT student (graduating 2027) and Oracle Certified Data Science Professional with
              hands-on Python, scikit-learn, FastAPI and PostgreSQL experience. Built a leakage-aware
              ML platform with 424 backend tests and a permission-safe natural-language-to-SQL
              assistant. Seeking ML or data science internships and entry-level roles starting 2027.
            </p>
          </div>

          <div className="resume-section">
            <h3>Core Skills</h3>
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.label} style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: 4 }}>
                <strong>{cat.label}:</strong> {cat.skills.join(', ')}
              </p>
            ))}
          </div>

          <div className="resume-section">
            <h3>Projects</h3>
            {PROJECTS.map((p) => (
              <div key={p.id} className="resume-item">
                <div className="resume-item-head">
                  <span>{p.name}</span>
                  <span style={{ fontSize: 12, opacity: 0.75 }}>{p.tech.join(' | ')}</span>
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, opacity: 0.88 }}>{p.description}</p>
              </div>
            ))}
          </div>

          <div className="resume-section">
            <h3>Work Experience</h3>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="resume-item">
                <div className="resume-item-head">
                  <span>
                    {exp.role} | {exp.company}
                  </span>
                  <span style={{ fontSize: 12, opacity: 0.75 }}>{exp.period}</span>
                </div>
                <ul>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="resume-section">
            <h3>Education &amp; Certifications</h3>
            {EDUCATION.map((ed) => (
              <div key={ed.id} className="resume-item-head" style={{ marginBottom: 6 }}>
                <span>
                  {ed.degree} — {ed.field} | {ed.institution}
                </span>
                <span style={{ fontSize: 12, opacity: 0.75 }}>{ed.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
