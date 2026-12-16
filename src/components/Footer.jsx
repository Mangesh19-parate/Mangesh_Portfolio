import { PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className={`footerMain ${theme}`}>
      <span>
        Designed &amp; Built for <span className="footer-accent">{PROFILE.name}</span>
      </span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>{PROFILE.location}</span>
    </footer>
  );
}
