'use client';

import { useTheme } from './useTheme';

export default function ThemeSelector() {
  const { theme, changeTheme, themes } = useTheme();

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold">Current theme: {theme}</h2>
      
      <div className="flex flex-wrap gap-2">
        {themes.map((t) => (
          <button
            key={t}
            onClick={() => changeTheme(t)}
            className={`px-4 py-2 rounded-md border transition-colors duration-300
              ${theme === t ? 'bg-[var(--color-primary)] text-[var(--color-primary-content)]' : 
               'bg-[var(--color-base-100)] text-[var(--color-base-content)]'}
            `}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
