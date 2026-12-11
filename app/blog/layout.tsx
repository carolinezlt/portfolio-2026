import type { ReactNode } from 'react'

// Keep the existing blog's narrow column after the root layout becomes full width.
export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="reading-width simple-page">{children}</div>
}
