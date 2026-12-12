import { useLayoutEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const root = document.documentElement
const storageKey = 'vin-workflow-theme'
const system = window.matchMedia('(prefers-color-scheme: dark)')

function readPreference(): Theme | null {
  try {
    const value = localStorage.getItem(storageKey)
    if (value === 'dark' || value === 'light') return value
  } catch {
    // The toggle still works when browser storage is disabled.
  }
  return null
}

export function ThemeToggle() {
  const [preference, setPreference] = useState(readPreference)
  const [systemDark, setSystemDark] = useState(system.matches)
  const theme = preference ?? (systemDark ? 'dark' : 'light')
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = 'Switch to ' + next + ' mode'

  useLayoutEffect(() => {
    const update = () => setSystemDark(system.matches)
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setPreference(readPreference())
    }
    system.addEventListener('change', update)
    window.addEventListener('storage', sync)
    return () => {
      system.removeEventListener('change', update)
      window.removeEventListener('storage', sync)
    }
  }, [])

  useLayoutEffect(() => {
    root.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim())
  }, [theme])

  function toggle() {
    setPreference(next)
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
