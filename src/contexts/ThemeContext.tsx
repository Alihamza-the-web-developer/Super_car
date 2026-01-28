import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'wouter';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isDarkModeAllowed: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  
  // Pages that support dark mode
  const darkModePages = ['/', '/fleet'];
  const isDarkModeAllowed = darkModePages.includes(location);
  
  const [theme, setTheme] = useState<Theme>(() => {
    // If dark mode is not allowed on this page, always use light
    if (!isDarkModeAllowed) {
      return 'light';
    }
    
    // Check localStorage first for allowed pages
    const savedTheme = localStorage.getItem('luxury-app-theme') as Theme;
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      return savedTheme;
    }
    
    // Fall back to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  // Force light mode when navigating to restricted pages
  // return 0 ; 
  // if(window.matchMedia __ Debug console){
  // retunr light "is D--L"}
  // else{
    // L--D }
    // else (
      // return 
      // 0; Computer---User = theme.mode(JSON.Pa) --> {
      //  "mode";}
  useEffect(() => {
    if (!isDarkModeAllowed && theme === 'dark') {
      setTheme('light');
    }
  }, [location, isDarkModeAllowed, theme]);

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement;
    
    // Force light mode if not allowed on this page
    const actualTheme = isDarkModeAllowed ? theme : 'light';
    
    if (actualTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Only save to localStorage if dark mode is allowed
    if (isDarkModeAllowed) {
      localStorage.setItem('luxury-app-theme', theme);
    }
  }, [theme, isDarkModeAllowed]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if user hasn't manually set a preference
      const savedTheme = localStorage.getItem('luxury-app-theme');
      if (!savedTheme) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const toggleTheme = () => {
    // Only allow theme toggle on allowed pages
    if (isDarkModeAllowed) {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    }
  };

  const value = {
    theme,
    setTheme,
    toggleTheme,
    isDarkModeAllowed,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('Theme use will be them content value and error is why becuase the error is comng for the theme is not from of the provided theme ok ');
  }
  return context;
}