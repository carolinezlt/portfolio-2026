import Link from 'next/link'

export const metadata = { title: 'Future Sketches' }

export default function FutureSketchesPage() {
  return (
    <section>
      <h1 className="page-title">Future Sketches</h1>
      <p className="document-pending">Selected work will be added here.</p>
      {/* Add the project links you choose here. */}
      <Link className="text-link" href="/projects">All projects</Link>
    </section>
  )
}
