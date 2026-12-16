import { useRef, useState } from 'react';
import { Briefcase, Calendar, ChevronLeft, ChevronRight, Code2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const goTo = (idx) => {
    const next = Math.max(0, Math.min(EXPERIENCES.length - 1, idx));
    setActiveIdx(next);
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll('.experience-card')[next];
    if (card) {
      const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      track.scrollTo({ left, behavior: 'smooth' });
    }
  };

  return (
    <section className="experience-container" id="expMain">
      <div className="experience-wrapper">
        <div className="experience-header">
          <span className="section-pill">Experience</span>
          <p className="header-subtitle">Verified freelance and Python engineering work</p>
        </div>

        <div className="carousel-container">
          <button
            className="nav-button prev"
            onClick={() => goTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous experience"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            className="nav-button next"
            onClick={() => goTo(activeIdx + 1)}
            disabled={activeIdx === EXPERIENCES.length - 1}
            aria-label="Next experience"
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="cards-carousel"
            ref={trackRef}
            onMouseDown={(e) => {
              dragRef.current = {
                active: true,
                startX: e.pageX - trackRef.current.offsetLeft,
                scrollLeft: trackRef.current.scrollLeft,
              };
            }}
            onMouseMove={(e) => {
              if (!dragRef.current.active) return;
              e.preventDefault();
              const x = e.pageX - trackRef.current.offsetLeft;
              trackRef.current.scrollLeft = dragRef.current.scrollLeft - (x - dragRef.current.startX) * 1.5;
            }}
            onMouseUp={() => {
              dragRef.current.active = false;
            }}
            onMouseLeave={() => {
              dragRef.current.active = false;
            }}
          >
            {EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className={`experience-card${activeIdx === idx ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="card-header">
                  <div>
                    <h3 className="company-name">{exp.company}</h3>
                    <p className="role-title">{exp.role}</p>
                    <span className="type-badge">{exp.type}</span>
                  </div>
                  <div className={`icon-container ${exp.gradient}`}>
                    {idx === 0 ? <Briefcase size={22} /> : <Code2 size={22} />}
                  </div>
                </div>

                <div className="card-meta">
                  <span className="meta-item">
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                  <span className="meta-item">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <div className="exp-skills">
                  {exp.skills.map((s) => (
                    <span key={s} className="exp-skill-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="carousel-dots">
            {EXPERIENCES.map((exp, idx) => (
              <button
                key={exp.id}
                className={`carousel-dot${activeIdx === idx ? ' active' : ''}`}
                onClick={() => goTo(idx)}
                aria-label={`Select ${exp.company}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
