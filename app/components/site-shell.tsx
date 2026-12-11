'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { usePortfolio } from './portfolio-state'
import { Navbar } from './nav'
import Footer from './footer'

export function SiteShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === '/'
  const { isOpen } = usePortfolio()
  return (
    <div className={`site-shell${isHome ? ' site-shell-home' : ''}`}>
      <div aria-hidden="true" className="site-top-strip" />
      {(!isHome || isOpen) && <Navbar home={isHome} />}
      <main id="main-content" className={isHome ? 'box-home-main' : 'site-main'}>{children}</main>
      {!isHome && <div className="reading-width site-footer"><Footer /></div>}
    </div>
  )
}
