import { useEffect, useState } from 'react'
import './App.css'

const determineIfSystemDefaultDark: () => boolean = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches || false

function App() {
  const [darkMode, setDarkMode] = useState(determineIfSystemDefaultDark() ? 'dark' : 'light')

  const handleChange = (e) => {
    setDarkMode(darkMode === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    
    function handleSystemDarkModeChange (result: MediaQueryList, e) {
      if (result.matches) setDarkMode('light')
    }

    if (window?.matchMedia) {
      if (!window?.matchMedia('(prefers-color-scheme: light)')) {
        window
          .matchMedia('(prefers-color-scheme: light)')
          .addEventListener('change', handleSystemDarkModeChange)
        }
    }

    return () => {
      window.matchMedia('(prefers-color-scheme: light)').removeEventListener('change',handleSystemDarkModeChange)
    }
  }, [darkMode])

  useEffect(() => {
    console.log(darkMode)
  }, [darkMode])

  return (
    <>
      <p>Current mode: {darkMode} mode </p>
      <button onClick={handleChange} >Toggle {darkMode} mode</button>
    </>
  )
}

export default App
