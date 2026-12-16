import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, FileText, Github, Send } from 'lucide-react';
import { GREETINGS, HERO_BIO_SEGMENTS, HERO_FEATURED, PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from './Navbar';

export default function Hero({ onOpenResume }) {
  const { theme } = useTheme();
  const [greetIndex, setGreetIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);

  // Typewriter cycling greetings
  useEffect(() => {
    const word = GREETINGS[greetIndex];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCharCount(word.length);
      return undefined;
    }

    let timeout;
    if (!deleting && charCount < word.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 95);
    } else if (!deleting && charCount === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 50);
    } else {
      setDeleting(false);
      setGreetIndex((i) => (i + 1) % GREETINGS.length);
    }
    return () => clearTimeout(timeout);
  }, [charCount, deleting, greetIndex]);

  // Reference scroll Z-exit progress (--hero-p)
  useEffect(() => {
    const heroEl = document.getElementById('navbars');
    if (!heroEl) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let ticking = false;
    const update = () => {
      ticking = false;
      if (window.innerWidth < 768) {
        heroEl.style.setProperty('--hero-p', '0');
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      const raw = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      const eased = raw * raw * (3 - 2 * raw);
      heroEl.style.setProperty('--hero-p', eased.toFixed(4));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentCard = HERO_FEATURED[featuredIdx];

  return (
    <section className={`intro ${theme}`} id="navbars">
      <div className="intro-left">
        <div className="introTexts">
          <span className="auto-type">
            {GREETINGS[greetIndex].slice(0, charCount)}
            <span className="typing-caret">|</span>
          </span>
          <span className="introText">
            {charCount > 0 ? ', I am' : 'I am'}
          </span>
        </div>

        <h1 className="name">{PROFILE.name}.</h1>
        <span className="introtwo">I build ML systems</span>

        <p className="info">
          {HERO_BIO_SEGMENTS.map((seg, i) => (
            <span key={i} className={seg.kw ? 'info-strong' : undefined}>
              {seg.text}
            </span>
          ))}
        </p>

        <div className="action-buttons">
          <button className="download download--desktop-only" onClick={onOpenResume}>
            <FileText size={18} />
            <span>Resume</span>
          </button>
          <button
            className="download download--mobile-only"
            onClick={() => scrollToSection('contact')}
          >
            <Send size={17} />
            <span>Get in touch</span>
          </button>
          <a
            className="download download-secondary"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div className="intro-right">
        <div className="current-project">
          <div className="rm-nav">
            <span className="rm-logo">LIVE BUILDS</span>
            <div className="rm-tabs">
              <button
                className={`rm-tab-btn${featuredIdx === 0 ? ' active' : ''}`}
                onClick={() => setFeaturedIdx(0)}
              >
                ML Studio
              </button>
              <button
                className={`rm-tab-btn${featuredIdx === 1 ? ' active' : ''}`}
                onClick={() => setFeaturedIdx(1)}
              >
                Lekhan
              </button>
            </div>
          </div>

          <div className="rm-body">
            <div className="rm-eyebrow-text">{currentCard.eyebrow}</div>
            <div className="rm-head-solid">{currentCard.headSolid}</div>
            <div className="rm-head-outline">{currentCard.headOutline}</div>
            <p className="rm-sub">{currentCard.sub}</p>

            <div className="rm-pills">
              {currentCard.tech.map((t) => (
                <span key={t} className="rm-pill">
                  {t}
                </span>
              ))}
            </div>

            <div className="rm-footer-row">
              <a
                href={currentCard.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rm-visit"
              >
                <span>{currentCard.cta}</span>
                <ArrowUpRight size={14} />
              </a>
              <button
                className="rm-tab-btn"
                style={{ color: 'var(--accent-primary)', background: 'transparent' }}
                onClick={() => scrollToSection('projectMain')}
              >
                All Projects →
              </button>
            </div>
          </div>
        </div>

        <div className="hero-cred-strip">
          <div>
            <span className="hero-cred-label">Verified Credential · 2025</span>
            <div className="hero-cred-title">
              Oracle Cloud Infrastructure Certified Data Science Professional
            </div>
          </div>
          <Award size={22} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
        </div>
      </div>
    </section>
  );
}
