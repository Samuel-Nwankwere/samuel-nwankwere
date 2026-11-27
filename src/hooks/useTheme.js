import { useEffect, useState } from 'react'

// Works out which theme to start with:
// 1. The theme the visitor picked before (saved in localStorage)
// 2. Otherwise, their device setting (light or dark mode)
function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // localStorage can be blocked (e.g. private browsing). Ignore it.
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

// Returns the current theme and a function to switch it.
export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  // Whenever the theme changes, update <html data-theme="..."> and save it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme

    // Updates the browser bar colour on mobile
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f8fa' : '#0a0b0d')

    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore if storage is blocked.
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
