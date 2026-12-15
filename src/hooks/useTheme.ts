// Light / dark theme state.
// - Default is LIGHT.
// - Saved in localStorage so the choice survives a reload.
// - Writes data-theme="dark|light" on <html>, which index.css reacts to.
import { useCallback, useEffect, useState } from 'react'
import type { Theme } from '../types'

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* storage unavailable – fall through */
  }
  return 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  // Keep <html data-theme> and localStorage in sync with state
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const toggle = useCallback(() => {
    // Temporarily enable the smooth colour fade (see .theme-transition in index.css)
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 900)
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggle }
}
