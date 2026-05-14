import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    // Brauzer xotirasi tekshirish (private mode da xato bo'lmasligi uchun try-catch)
    try {
      const saved = localStorage.getItem('theme');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', JSON.stringify(isDark));
    } catch {
      // Private mode yoki storage bloklangan — o'tkazib yuboriladi
    }
    // HTML-ga dark class qo'shish/olib tashlash
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const theme = {
    isDark,
    colors: isDark ? {
      bg: '#0a0a1f',
      bgSecondary: '#1a1a2e',
      bgCard: 'rgba(30, 41, 59, 0.4)',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: 'rgba(51, 65, 85, 0.3)',
      primary: '#00d4ff',
      secondary: '#ff9500',
      accent: '#22c55e'
    } : {
      bg: '#ffffff',
      bgSecondary: '#f8f9fa',
      bgCard: 'rgba(248, 249, 250, 0.8)',
      text: '#1a1a1a',
      textSecondary: '#4b5563',
      border: 'rgba(200, 200, 200, 0.3)',
      primary: '#0084ff',
      secondary: '#ff7500',
      accent: '#22c55e'
    }
  };

  return (
    <ThemeContext.Provider value={{ ...theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme xatosiz Context ichida ishlatilishi kerak');
  }
  return context;
}
