import type { ReactNode } from 'react';
import { useTheme } from '@/shared/hooks/useTheme';
import { Button } from '@/shared/components/Button';

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div className="fixed top-4 right-4 z-50">
        <Button variant="ghost" size="sm" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' || theme === 'dracula' ? '🌙' : '☀️'}
        </Button>
      </div>
      {children}
    </>
  );
};
