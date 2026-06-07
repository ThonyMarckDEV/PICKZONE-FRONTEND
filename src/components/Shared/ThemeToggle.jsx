import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'context/ThemeContext';

const ThemeToggle = ({ className = '' }) => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className={`relative flex items-center justify-center w-9 h-9 rounded-xl border transition-all duration-300
                bg-surface-2 dark:bg-surface-2
                border-surface-border dark:border-surface-border
                hover:border-brand-gold/40 dark:hover:border-brand-gold/40
                text-ink-subtle dark:text-ink-subtle
                hover:text-brand-gold dark:hover:text-brand-gold
                shadow-inner-sm
                ${className}`}
        >
            <span className={`absolute transition-all duration-300 ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}>
                <Sun size={15} />
            </span>
            <span className={`absolute transition-all duration-300 ${isDark ? 'opacity-0 -rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}>
                <Moon size={15} />
            </span>
        </button>
    );
};

export default ThemeToggle;