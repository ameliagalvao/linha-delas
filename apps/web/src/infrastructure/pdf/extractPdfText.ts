import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = pdfWorkerUrl

export type ExtractedPdfText = {
  text: string
  pageCount: number
}

export async function extractPdfText(
  file: File,
): Promise<ExtractedPdfText> {
  const buffer = await file.arrayBuffer()

  const loadingTask = getDocument({
    data: new Uint8Array(buffer),
  })

  try {
    const pdf = await loadingTask.promise
    const pages: string[] = []

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber)
      const content = await page.getTextContent()

      let pageText = ''

      for (const item of content.items) {
        if ('str' in item) {
          pageText += item.str

          if (item.hasEOL) {
            pageText += '\n'
          }
        }
      }

      pages.push(pageText.trim())
      page.cleanup()
    }

    return {
      text: pages.join('\n\n').trim(),
      pageCount: pdf.numPages,
    }
  } finally {
    await loadingTask.destroy()
  }
}