import { useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import {
  EDUCATION,
  HIGHLIGHT_CARDS,
  SKILL_CATEGORIES,
  SKILL_NOTES,
} from '../data/portfolioData';

function SkillPill({ name }) {
  const [open, setOpen] = useState(false);
  const note = SKILL_NOTES[name];

  return (
    <span
      className="skill-pill-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className={`skill-pill${open ? ' active' : ''}`}>{name}</span>
      {note && <span className={`skill-popup${open ? ' open' : ''}`}>{note}</span>}
    </span>
  );
}

export default function SkillsAndEducation() {
  const [openEduId, setOpenEduId] = useState(null);

  return (
    <div className="skills-edu-slide">
      <section className="skillsMain" id="skills">
        <div className="skills-inner">
          <div className="skills-layout">
            <div className="skills-left">
              <div className="skills-header">
                <span className="section-pill">Skills</span>
                <h2 className="skills-title">Tech Stack</h2>
              </div>

              <div className="skills-grid">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.label} className="skill-row">
                    <span className="skill-cat-label">{cat.label}</span>
                    <div className="skill-pills">
                      {cat.skills.map((skill) => (
                        <SkillPill key={skill} name={skill} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="skills-right">
              <div className="skills-header">
                <span className="section-pill">Credentials</span>
                <h2 className="skills-title">Verified Highlights</h2>
              </div>

              <div className="da-cards">
                {HIGHLIGHT_CARDS.map((card) =>
                  card.href ? (
                    <a
                      key={card.id}
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="da-card"
                    >
                      <div>
                        <div className="da-card-eyebrow">{card.eyebrow}</div>
                        <div className="da-card-name">{card.title}</div>
                      </div>
                      <div
                        className="da-card-meta"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                      >
                        <span>{card.meta}</span>
                        <ArrowUpRight size={13} style={{ color: 'var(--accent-primary)' }} />
                      </div>
                    </a>
                  ) : (
                    <div key={card.id} className="da-card">
                      <div>
                        <div className="da-card-eyebrow">{card.eyebrow}</div>
                        <div className="da-card-name">{card.title}</div>
                      </div>
                      <div className="da-card-meta">{card.meta}</div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="EduMain" id="education">
        <div className="edu-inner">
          <div className="edu-header">
            <span className="section-pill">Education &amp; Certification</span>
          </div>

          <div className="edu-grid">
            {EDUCATION.map((item) => {
              const isOpen = openEduId === item.id;
              return (
                <div key={item.id} className="edu-card">
                  <div className={`edu-card-info${isOpen ? ' hidden' : ''}`}>
                    <span className="edu-eyebrow">{item.eyebrow}</span>
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-field">{item.field}</p>
                    <p className="edu-uni">
                      {item.institution}
                      {item.institution.includes(item.location.split(',')[0])
                        ? ''
                        : ` · ${item.location}`}
                    </p>
                  </div>

                  <div className={`edu-expand${isOpen ? ' open' : ''}`}>
                    <span className="edu-eyebrow">{item.period}</span>
                    <h4 className="edu-degree" style={{ fontSize: '1rem', color: '#fff' }}>
                      {item.institution}
                    </h4>
                    <div className="edu-courses">
                      {item.highlights.map((h) => (
                        <span key={h} className="edu-course-pill">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    className={`edu-plus-btn${isOpen ? ' active' : ''}`}
                    onClick={() => setOpenEduId(isOpen ? null : item.id)}
                    aria-label={isOpen ? `Close ${item.degree}` : `Expand ${item.degree}`}
                  >
                    {isOpen ? <X size={18} /> : <Plus size={18} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
