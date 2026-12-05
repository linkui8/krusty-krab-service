import React from 'react'
import { useState, useEffect} from 'react'

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark') {
            setIsDark(true);
        }
    }, []);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);
  return (
    <button onClick={() => setIsDark(!isDark)} className='p-2 font-semibold rounded-full bg-slate-200 dark:bg-slate-500 hover:bg-slate-300 dark:hover:bg-slate-600 text-black dark:text-white transition-colors'>
        {isDark ? 'light':'dark'}
    </button>
  );
}