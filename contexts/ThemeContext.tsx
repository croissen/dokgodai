// contexts/ThemeContext.tsx
import React, { createContext, useContext, useState, useMemo } from 'react';
import { useColorScheme } from 'react-native'; // useColorScheme은 react-native에서 가져오는 게 안전

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  toggleThemeMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [userPreferredThemeMode, setUserPreferredThemeMode] = useState<ThemeMode | null>(null);

  const themeMode = userPreferredThemeMode || systemColorScheme || 'light';

  const toggleThemeMode = () => {
    setUserPreferredThemeMode(prevMode => (prevMode === 'dark' ? 'light' : 'dark'));
  };

  const value = useMemo(() => ({ themeMode, toggleThemeMode }), [themeMode]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};