import { useState, useEffect } from 'react'
import { themes } from '@/config/salon'

type Theme = typeof themes[number]

export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0])
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('salon-theme')
    const savedDarkMode = localStorage.getItem('salon-dark-mode')
    
    if (savedTheme) {
      const theme = themes.find(t => t.id === savedTheme)
      if (theme) setCurrentTheme(theme)
    }
    
    if (savedDarkMode === 'true') {
      setIsDark(true)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    
    // Remove all theme classes
    themes.forEach(theme => {
      if (theme.class) root.classList.remove(theme.class)
    })
    root.classList.remove('dark')
    
    // Add current theme class
    if (currentTheme.class) {
      root.classList.add(currentTheme.class)
    }
    
    // Add dark mode if enabled
    if (isDark) {
      root.classList.add('dark')
    }
    
    // Save to localStorage
    localStorage.setItem('salon-theme', currentTheme.id)
    localStorage.setItem('salon-dark-mode', String(isDark))
  }, [currentTheme, isDark])

  const changeTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId)
    if (theme) setCurrentTheme(theme)
  }

  const toggleDarkMode = () => {
    setIsDark(prev => !prev)
  }

  return {
    currentTheme,
    isDark,
    changeTheme,
    toggleDarkMode,
    themes,
  }
}
