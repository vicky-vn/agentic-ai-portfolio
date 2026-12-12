import { useLayoutEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const root = document.documentElement
const storageKey = 'vin-workflow-theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => root.dataset.theme === 'light' ? 'light' : 'dark')
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = 'Switch to ' + next + ' mode'

  useLayoutEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        setTheme(event.newValue === 'light' ? 'light' : 'dark')
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  useLayoutEffect(() => {
    root.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim())
  }, [theme])

  function toggle() {
    setTheme(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // Keep the in-memory preference for this visit.
    }
  }

  return <button className="themeToggle iconBtn" aria-label={label} title={label} onClick={toggle}>
    {theme === 'dark' ? <Sun/> : <Moon/>}
  </button>
}
