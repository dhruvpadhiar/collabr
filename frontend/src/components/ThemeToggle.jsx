import { useTheme } from '../context/ThemeProvider';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      className="theme-toggle" 
      onClick={toggleTheme} 
      aria-label="Toggle Theme"
      title="Toggle Theme"
    >
      <div className={`icon-container ${theme === 'dark' ? 'rotate' : ''}`}>
        {theme === 'dark' ? (
          <Moon size={20} strokeWidth={2} />
        ) : (
          <Sun size={20} strokeWidth={2} />
        )}
      </div>
    </button>
  );
}
