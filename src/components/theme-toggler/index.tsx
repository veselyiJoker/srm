'use client';

import { cn } from '@lib/utils';
import { DarkThemeIcon } from '@components/icons/DarkTheme';
import { LightThemeIcon } from '@components/icons/LightTheme';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export const ThemeToggler = () => {
  const [ mounted, setMounted ] = useState(false)

  const { theme, setTheme, resolvedTheme } = useTheme()
  const currentTheme = theme === "system" ? resolvedTheme : theme
  const isDark = currentTheme === "dark"

  useEffect(() => setMounted(true), [])

  if (mounted) return (
    <div className={cn(
      'min-w-[80px]',
      'z-60',
    )}>
      <button className={cn(
        'p-[8px]',
        'text-icon-primary',
        'cursor-pointer',
        'duration-[0.4s]',
        {
          'text-icon-secondary': isDark,
        }
      )}
        onClick={ ()=> setTheme('dark') }
      >
        <DarkThemeIcon />
      </button>
      <button className={cn(
        'p-[8px]',
        'text-icon-primary',
        'cursor-pointer',
        'duration-[0.4s]',
        {
          'text-icon-secondary': !isDark,
        }
      )}
        onClick={ ()=> setTheme('light') }
      >
        <LightThemeIcon />
      </button>
    </div>
  )
}
