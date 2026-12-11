import { PDFDocument } from 'app/components/pdf-document'

export const metadata = { title: 'CV' }

export default function CVPage() {
  return <PDFDocument title="CV" filename="caroline-zhang-cv.pdf" />
}
