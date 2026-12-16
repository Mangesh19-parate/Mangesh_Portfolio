import { Fragment, useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Github, Linkedin } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_PILLS, PROFILE } from '../data/portfolioData';
import portraitImg from '../assets/mangesh-portrait.png';

export default function About({ onOpenResume }) {
  const cardRef = useRef(null);
  const [openPill, setOpenPill] = useState(null);

  useEffect(() => {
    if (!openPill) return undefined;
    const onMouseDown = (e) => {
      if (!e.target.closest('.about-pill-wrap')) setOpenPill(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPill(null);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPill]);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || window.innerWidth <= 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width - 0.5;
    const ry = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--ary', `${(8 * rx).toFixed(2)}deg`);
    el.style.setProperty('--arx', `${(6 * -ry).toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--arx', '0deg');
    el.style.setProperty('--ary', '0deg');
  };

  return (
    <section
      className="aboutMain"
      id="about"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="about-glass__bend" />
      <div className="about-glass__edge" />

      <div className="aboutLeft">
        <div className="about-photo-wrap">
          <div className="about-photo-ring" aria-hidden="true" />
          <img
            src={portraitImg}
            alt={PROFILE.name}
            className="about-photo-img"
          />
        </div>
      </div>

      <div className="aboutRight">
        <span className="section-pill">About Me</span>

        {ABOUT_PARAGRAPHS.map((paragraph, pIdx) => (
          <p key={pIdx} className="aboutRightContent">
            {paragraph.map((seg, sIdx) => {
              const meta = seg.pill ? ABOUT_PILLS[seg.pill] : null;
              const isOpen = openPill === seg.pill;
              if (meta) {
                const lastSpace = seg.text.lastIndexOf(' ');
                const lead = lastSpace === -1 ? '' : seg.text.slice(0, lastSpace + 1);
                const tail = lastSpace === -1 ? seg.text : seg.text.slice(lastSpace + 1);
                return (
                  <Fragment key={sIdx}>
                    {lead && <span className={seg.kw ? 'reveal-word kw' : 'reveal-word'}>{lead}</span>}
                    <span style={{ whiteSpace: 'nowrap' }}>
                      <span className={seg.kw ? 'reveal-word kw' : 'reveal-word'}>{tail}</span>
                      <span className="about-pill-wrap">
                        <button
                          type="button"
                          className={`about-pill${isOpen ? ' active' : ''}`}
                          onClick={() => setOpenPill(isOpen ? null : seg.pill)}
                          aria-expanded={isOpen}
                          aria-label={`Details about ${meta.title}`}
                        >
                          <ChevronDown size={12} />
                        </button>
                        {isOpen && (
                          <div className={`about-pill-modal${pIdx === 2 ? ' open-up' : ''}`}>
                            <h4>{meta.title}</h4>
                            <p>{meta.desc}</p>
                          </div>
                        )}
                      </span>
                    </span>
                  </Fragment>
                );
              }
              return (
                <span key={sIdx} className={seg.kw ? 'reveal-word kw' : 'reveal-word'}>
                  {seg.text}
                </span>
              );
            })}
          </p>
        ))}

        <div className="aboutButtons">
          <button className="aboutLinkedin aboutResume--mobile-only" onClick={onOpenResume}>
            <FileText size={15} />
            <span>Resume</span>
          </button>
          <a
            className="aboutLinkedin"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            className="aboutLinkedin"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={15} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
