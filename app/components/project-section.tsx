import type { ReactNode } from 'react'

// Reuse this for each project chapter. Keep text and media in reading order.
export function ProjectSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="project-section">
      <h2>{title}</h2>
      <div className="project-section-body">{children}</div>
    </section>
  )
}
