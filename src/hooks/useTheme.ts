import { useState, useEffect } from 'react'

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('achan2-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('achan2-theme', dark ? 'dark' : 'light')
  }, [dark])

  return { dark, toggle: () => setDark((d) => !d) }
}

export default useTheme
