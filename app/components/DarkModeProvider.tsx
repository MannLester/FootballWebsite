'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const DarkModeContext = createContext({
  isDark: false,
  toggleDarkMode: () => {},
});

export const useDarkMode = () => useContext(DarkModeContext);

export const DarkModeProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(savedMode);
    setMounted(true);

    const handleDarkModeToggle = (event: CustomEvent) => {
      setIsDark(event.detail);
    };

    window.addEventListener('darkModeToggle', handleDarkModeToggle as EventListener);
    return () => window.removeEventListener('darkModeToggle', handleDarkModeToggle as EventListener);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    localStorage.setItem('darkMode', newMode.toString());
  };

  if (!mounted) {
    return <div>{children}</div>;
  }

  return (
    <DarkModeContext.Provider value={{ isDark, toggleDarkMode }}>
      <div className={isDark ? 'dark-theme' : 'light-theme'}>
        {children}
      </div>
    </DarkModeContext.Provider>
  );
};