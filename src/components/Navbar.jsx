import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Moon, Send, Sun } from 'lucide-react';
import { ACCENT_COLORS, NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import portraitImg from '../assets/mangesh-portrait.png';

export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Navbar({ onOpenResume }) {
  const { theme, toggleTheme, accentColor, applyAccentColor } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeKey, setActiveKey] = useState('home');
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const pickerRef = useRef(null);
  const menuRef = useRef(null);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      setPastHero(window.scrollY > 0.7 * window.innerHeight);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const updateIndicator = useCallback((key) => {
    const menuEl = menuRef.current;
    if (!menuEl) return;
    const idx = NAV_ITEMS.findIndex((item) => item.key === key);
    const btn = menuEl.querySelectorAll('.desktopMenuListItem')[idx];
    if (!btn) return;
    const btnRect = btn.getBoundingClientRect();
    const menuRect = menuEl.getBoundingClientRect();
    setIndicator({ left: btnRect.left - menuRect.left, width: btnRect.width, ready: true });
  }, []);

  useEffect(() => {
    updateIndicator(activeKey);
    const onResize = () => updateIndicator(activeKey);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeKey, updateIndicator]);

  useEffect(() => {
    const map = new Map();
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.to);
      if (el) map.set(el, item.key);
    });
    if (!map.size) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntilRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            const key = map.get(entry.target);
            if (key) setActiveKey(key);
          }
        });
      },
      { threshold: [0.45] }
    );
    map.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (key, targetId) => {
    lockUntilRef.current = Date.now() + 900;
    setActiveKey(key);
    setMobileOpen(false);
    scrollToSection(targetId);
  };

  return (
    <nav className={`navbar ${theme}${scrolled ? ' scrolled' : ''}${pastHero ? ' past-hero' : ''}`} id="navbar">
      <div className="logo-wrap">
        <button className="logo" onClick={() => scrollToSection('navbars')} aria-label="Back to top">
          <span className="logo-face logo-front">{PROFILE.initials}</span>
          <img className="logo-face logo-back logo-back-img" src={portraitImg} alt={PROFILE.name} />
        </button>
        <button className="logo-sayhi" onClick={() => scrollToSection('contact')}>
          <span role="img" aria-label="wave">
            👋
          </span>
          <span>Say Hi</span>
        </button>
      </div>

      <div className="desktopMenu" ref={menuRef}>
        {indicator.ready && (
          <span
            className="nav-liquid-sheen"
            style={{ width: `${indicator.width}px`, transform: `translateX(${indicator.left}px)` }}
          />
        )}
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`desktopMenuListItem${activeKey === item.key ? ' nav-active' : ''}`}
            onClick={() => handleNavClick(item.key, item.to)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="buttonContainer">
        <div className="theme-controls" ref={pickerRef}>
          <button
            className="themeToggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title="Toggle theme"
          >
            <span className="theme-bubble__ball">
              <span className={`theme-bubble__water${theme === 'light' ? ' light' : ''}`} />
              <span className="theme-bubble__icon">
                {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
              </span>
            </span>
          </button>

          <button
            className={`theme-chevron${pickerOpen ? ' open' : ''}`}
            onClick={() => setPickerOpen((o) => !o)}
            aria-label="Choose accent color"
          >
            <ChevronDown size={13} />
          </button>

          {pickerOpen && (
            <div className="theme-picker" role="menu">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.label}
                  className={`theme-swatch${accentColor === c.value ? ' active' : ''}`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                  aria-label={`Accent color ${c.label}`}
                  onClick={() => {
                    applyAccentColor(c);
                    setPickerOpen(false);
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <button className="resumeBtn" onClick={onOpenResume} aria-label="View resume" title="View resume">
          <FileText size={16} />
        </button>

        <button className="desktopMenuBtn" onClick={() => scrollToSection('contact')}>
          <Send size={14} />
          <span>Get in touch</span>
        </button>
      </div>

      <button
        className="menuIcon"
        onClick={() => setMobileOpen((o) => !o)}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
      >
        <span className={`hamburger${mobileOpen ? ' open' : ''}`}>
          <span className="bar bar1" />
          <span className="bar bar2" />
          <span className="bar bar3" />
        </span>
      </button>

      <div className={`mobileMenu${mobileOpen ? ' show' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            className="mobileMenuListItem"
            onClick={() => handleNavClick(item.key, item.to)}
          >
            {item.label}
          </button>
        ))}
        <button
          className="mobileMenuListItem"
          onClick={() => {
            setMobileOpen(false);
            onOpenResume();
          }}
        >
          Resume
        </button>
        <button
          className="mobileMenuListItem"
          onClick={() => {
            setMobileOpen(false);
            scrollToSection('contact');
          }}
        >
          Contact
        </button>
        <button className="mobileThemeToggle" onClick={toggleTheme}>
          Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </nav>
  );
}
