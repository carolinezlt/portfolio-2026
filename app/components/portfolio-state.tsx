'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { readingPaths } from 'app/projects/data'

export type ReadingPath = 'all' | (typeof readingPaths)[number]['slug']
type Theme = 'light' | 'dark'
const sessionKey = 'caroline-portfolio-exploration'
const PortfolioContext = createContext<{
  ready: boolean; isOpen: boolean; animateBox: boolean; selectedPath: ReadingPath; theme: Theme
  openBox: () => void; closeBox: () => void
  choosePath: (path: ReadingPath) => void; toggleTheme: () => void
} | null>(null)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [animateBox, setAnimateBox] = useState(false)
  const [selectedPath, setSelectedPath] = useState<ReadingPath>('all')
  const [theme, setTheme] = useState<Theme>('light')
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(sessionKey) || 'null')
      if (saved) {
        setIsOpen(saved.isOpen === true)
        if (readingPaths.some(path => path.slug === saved.selectedPath)) setSelectedPath(saved.selectedPath)
      }
    } catch { /* Storage is optional. */ }
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch {}
  }, [ready, theme])
  useEffect(() => {
    if (!ready) return
    try { sessionStorage.setItem(sessionKey, JSON.stringify({ isOpen, selectedPath })) } catch {}
  }, [ready, isOpen, selectedPath])
  const openBox = useCallback(() => { setAnimateBox(true); setIsOpen(true) }, [])
  const closeBox = useCallback(() => { setAnimateBox(true); setIsOpen(false) }, [])
  const choosePath = useCallback((path: ReadingPath) => {
    setSelectedPath(path); setAnimateBox(true); setIsOpen(true)
  }, [])
  const toggleTheme = useCallback(() => setTheme(theme => theme === 'light' ? 'dark' : 'light'), [])
  return <PortfolioContext.Provider value={{ ready, isOpen, animateBox, selectedPath, theme, openBox, closeBox, choosePath, toggleTheme }}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  const value = useContext(PortfolioContext)
  if (!value) throw new Error('PortfolioProvider is required')
  return value
}
