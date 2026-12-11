import { PDFDocument } from 'app/components/pdf-document'

export const metadata = { title: 'Portfolio PDF' }

export default function PortfolioPDFPage() {
  return <PDFDocument title="Portfolio PDF" filename="caroline-zhang-portfolio.pdf" />
}
