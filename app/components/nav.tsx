'use client'

import Link from 'next/link'
import { usePortfolio } from './portfolio-state'

export function Navbar({ home = false }: { home?: boolean }) {
  const { theme, toggleTheme } = usePortfolio()
  const label = `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`
  return (
    <header className={`portfolio-header${home ? ' portfolio-header-home' : ''}`}>
      <div className="portfolio-identity">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {theme === 'light' ? <path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>}
          </svg>
        </button>
        <Link className="nav-link" href="/">Caroline Zhang</Link>
      </div>
      <nav className="portfolio-nav" aria-label="Main navigation">
        <Link className="nav-link" href="/projects">All projects</Link>
        <Link className="nav-link" href="/about">About</Link>
        <Link className="nav-link" href="/cv">CV</Link>
        <Link className="nav-link" href="/pdf">PDF</Link>
      </nav>
    </header>
  )
}
