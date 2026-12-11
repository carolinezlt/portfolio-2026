import Link from 'next/link'
import type { ReactNode } from 'react'

// This wrapper is shared by /projects and every /projects/... page.
// Change the width and spacing here once; edit individual content in page.tsx.
export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
      <div className="content-width project-layout">
          <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-link"
          >
              <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
              >
                  <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                  />
              </svg>
              <span>Back to the box</span>
          </Link>
      {children}
    </div>
  )
}
