import useTheme from '../hooks/useTheme.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

// Button that switches between dark and light mode.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      {/* Show the icon of the theme you will switch TO */}
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
