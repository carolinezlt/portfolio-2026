import { existsSync } from 'node:fs'
import path from 'node:path'

// Files live in public/pdf/. Do not include "public" in the URL.
export function PDFDocument({ title, filename }: { title: string; filename: string }) {
  const available = existsSync(path.join(process.cwd(), 'public', 'pdf', filename))
  const url = `/pdf/${filename}`

  return (
    <section className="content-width simple-page">
      <h1 className="page-title">{title}</h1>
      {available ? (
        <>
          <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">Open PDF</a>
          <object className="pdf-reader" data={url} type="application/pdf" aria-label={`${title} PDF`}>
            <p>The PDF could not be displayed. Please use the link above.</p>
          </object>
        </>
      ) : (
        <p className="document-pending">PDF coming soon.</p>
      )}
    </section>
  )
}
