import type { ReactNode } from 'react'

export default function PathsLayout({ children }: { children: ReactNode }) {
  return <div className="content-width simple-page">{children}</div>
}
