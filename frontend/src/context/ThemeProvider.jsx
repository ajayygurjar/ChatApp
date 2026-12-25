import { useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './themeContext'

// The saved theme is applied before first paint by the inline script in index.html;
// this provider keeps <html class="dark"> and localStorage in sync afterwards.
const readTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0b14' : '#f3f4fa')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable — theme just won't persist */
    }
  }, [theme])

  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }),
    [theme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
