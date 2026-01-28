import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      
      <button
        onClick={toggleTheme}
        className={`
          relative flex items-center justify-center w-16 h-8 rounded-full
          transition-all duration-500 ease-in-out
          focus:outline-none focus:ring-4 focus:ring-opacity-30
          hover:scale-105 active:scale-95
          ${theme === 'dark' 
            ? 'bg-gradient-to-r from-purple-600 to-blue-600 focus:ring-blue-300' 
            : 'bg-gradient-to-r from-yellow-400 to-orange-500 focus:ring-yellow-300'
          }
          shadow-lg hover:shadow-xl
          group
        `}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {/* Toggle Circle */}
        <div
          className={`
            absolute w-6 h-6 bg-white rounded-full shadow-md
            transition-all duration-500 ease-in-out
            flex items-center justify-center
            group-hover:shadow-lg
            ${theme === 'dark' 
              ? 'translate-x-4 rotate-180' 
              : 'translate-x-0 rotate-0'
            }
          `}
        >
          {/* Icons inside the circle */}
          <div className="relative w-4 h-4">
            <Sun
              className={`
                absolute inset-0 w-4 h-4 text-orange-500
                transition-all duration-500 ease-in-out
                ${theme === 'dark' 
                  ? 'opacity-0 scale-0 rotate-180' 
                  : 'opacity-100 scale-100 rotate-0'
                }
              `}
            />
            <Moon
              className={`
                absolute inset-0 w-4 h-4 text-blue-600
                transition-all duration-500 ease-in-out
                ${theme === 'dark' 
                  ? 'opacity-100 scale-100 rotate-0' 
                  : 'opacity-0 scale-0 -rotate-180'
                }
              `}
            />
          </div>
        </div>

        {/* Background Icons */}
        <div className="flex items-center justify-between w-full px-1">
          <Sun
            className={`
              w-4 h-4 text-white/80
              transition-all duration-500 ease-in-out
              ${theme === 'dark' ? 'opacity-60 scale-90' : 'opacity-100 scale-100'}
            `}
          />
          <Moon
            className={`
              w-4 h-4 text-white/80
              transition-all duration-500 ease-in-out
              ${theme === 'dark' ? 'opacity-100 scale-100' : 'opacity-60 scale-90'}
            `}
          />
        </div>

        {/* Glow Effect */}
        <div
          className={`
            absolute inset-0 rounded-full
            transition-all duration-500 ease-in-out
            ${theme === 'dark'
              ? 'shadow-[0_0_20px_rgba(147,51,234,0.3)]'
              : 'shadow-[0_0_20px_rgba(251,191,36,0.3)]'
            }
            opacity-0 group-hover:opacity-100
          `}
        />
      </button>

    </div>
  );
}

// Alternative compact version for mobile/smaller spaces
export function CompactThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative w-14 h-7 rounded-full
        transition-all duration-500 ease-in-out
        focus:outline-none focus:ring-3 focus:ring-opacity-40
        hover:scale-105 active:scale-95
        shadow-lg hover:shadow-xl
        ${theme === 'dark' 
          ? 'bg-gradient-to-r from-slate-700 to-slate-600 focus:ring-blue-300' 
          : 'bg-gradient-to-r from-yellow-400 to-orange-400 focus:ring-yellow-300'
        }
        ${className}
      `}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div
        className={`
          absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md
          transition-all duration-500 ease-in-out
          flex items-center justify-center
          hover:shadow-lg
          ${theme === 'dark' ? 'translate-x-7' : 'translate-x-0.5'}
        `}
      >
        <div className="relative w-3 h-3">
          <Sun
            className={`
              absolute inset-0 w-3 h-3 text-orange-500
              transition-all duration-500 ease-in-out
              ${theme === 'dark' 
                ? 'opacity-0 scale-0 rotate-180' 
                : 'opacity-100 scale-100 rotate-0'
              }
            `}
          />
          <Moon
            className={`
              absolute inset-0 w-3 h-3 text-slate-700
              transition-all duration-500 ease-in-out
              ${theme === 'dark' 
                ? 'opacity-100 scale-100 rotate-0' 
                : 'opacity-0 scale-0 -rotate-180'
              }
            `}
          />
        </div>
      </div>
      
      {/* Glow effect for luxury feel */}
      <div
        className={`
          absolute inset-0 rounded-full
          transition-all duration-500 ease-in-out
          ${theme === 'dark'
            ? 'shadow-[0_0_15px_rgba(148,163,184,0.3)]'
            : 'shadow-[0_0_15px_rgba(251,191,36,0.3)]'
          }
          opacity-0 hover:opacity-100
        `}
      />
    </button>
  );
}
