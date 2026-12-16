import { createContext, useContext, useEffect, useState } from 'react';
import { ACCENT_COLORS } from '../data/portfolioData';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('mp_theme') || 'dark');
  const [accent, setAccent] = useState(() => {
    const saved = localStorage.getItem('mp_accent');
    return ACCENT_COLORS.find((c) => c.value === saved) || ACCENT_COLORS[0];
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme !== 'light');
    localStorage.setItem('mp_theme', theme);

    // Preserve light-mode default accent when user hasn't customized away from Gold
    if (accent.value === '#FFD460' && theme === 'light') {
      root.style.setProperty('--accent-primary', '#2e86ab');
      root.style.setProperty('--accent-secondary', '#3182ce');
    } else {
      root.style.setProperty('--accent-primary', accent.value);
      root.style.setProperty('--accent-secondary', accent.secondary);
    }

    const id = requestAnimationFrame(() => root.classList.remove('theme-switching'));
    return () => cancelAnimationFrame(id);
  }, [theme, accent]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const applyAccentColor = (colorObj) => {
    setAccent(colorObj);
    localStorage.setItem('mp_accent', colorObj.value);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accentColor: accent.value, applyAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
