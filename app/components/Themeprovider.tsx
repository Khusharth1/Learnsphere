'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_KEY = 'learnsphere_theme_v1';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');

  // Apply CSS variables to :root for the active theme (no inline per-element styling)
  const applyThemeVars = (t: Theme) => {
    const root = document.documentElement;
    const isDark = t === 'dark';

    // Palette
    root.style.setProperty('--primary', '#00C853');
    root.style.setProperty('--secondary', '#40C4FF');
    root.style.setProperty('--gold', '#FFD700');

    // Surfaces & text
    root.style.setProperty('--bg', isDark ? '#0B132B' : '#F8FAFC');
    root.style.setProperty('--card', isDark ? '#0F1A2B' : '#FFFFFF');
    root.style.setProperty('--text', isDark ? '#E5E7EB' : '#0B132B');
    root.style.setProperty('--muted', isDark ? '#9AA4B2' : '#6B7280');
    root.style.setProperty('--border', isDark ? '#1E293B' : '#E5E7EB');
    root.style.setProperty('--track', isDark ? '#1F2A3A' : '#E5E7EB');

    // Smooth color transition
    root.style.setProperty('--transition-speed', '250ms');

    document.documentElement.setAttribute('data-theme', t);
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY) as Theme | null;
      if (saved === 'dark' || saved === 'light') {
        setThemeState(saved);
        // Apply immediately on mount
        applyThemeVars(saved);
        return;
      }
    } catch {
      /* noop */
    }
    // Default apply
    applyThemeVars('light');
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem(THEME_KEY, theme); } catch {}
    applyThemeVars(theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  const value: ThemeContextValue = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
