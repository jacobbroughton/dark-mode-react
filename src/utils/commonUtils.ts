// Common Utilities

export function getSystemTheme(): "dark" | 'light' {
  if (!window.matchMedia) {
    console.warn('!! No window.matchMedia value in theme.  Defaulting to dark mode')
    return 'dark' // safe option
  }
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
  
  console.warn("!! No system theme. Defaulting to dark mode")
  return 'dark'
}

export function getLocalStorageTheme(): 'dark' | 'light' | null {
  const localStorageTheme = localStorage.getItem('demo-theme')
  if (!localStorageTheme) return null
  if (localStorageTheme !== 'dark' && localStorageTheme !== 'light') return null
  if (localStorageTheme === 'dark') return 'dark'
  if (localStorageTheme === 'light') return 'light'
  return null
}

export function getOppositeTheme(theme: 'dark' | 'light'): 'dark' | 'light' {
  if (theme === 'dark') return 'light'
  return 'dark'
}