import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'
import { extractPdfText } from '../infrastructure/pdf/extractPdfText'
import type { ExtractedPdfText } from '../infrastructure/pdf/extractPdfText'
import { parseRecipeText } from '../domain/recipe/parseRecipeText'
import './PdfRecipeReader.css'

export function PdfRecipeReader() {
  const inputId = useId()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState<ExtractedPdfText | null>(null)
  
  const hasRecognizedStitchCounts = result
  ? parseRecipeText(result.text).some(
      row => row.stitchCount !== null,
    )
  : false

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]

    if (!file) {
      return
    }

    event.currentTarget.value = ''

    setError('')
    setResult(null)
    setFileName('')

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Escolha um arquivo em formato PDF.')
      return
    }

    setFileName(file.name)
    setIsLoading(true)

    try {
      const extracted = await extractPdfText(file)

      if (!extracted.text.trim()) {
        setError(
          'Não encontramos texto neste PDF. Ele pode conter apenas imagens. ' +
          'Tente uma receita em que seja possível selecionar e copiar o texto.',
        )
        return
      }

      setResult(extracted)
    } catch (error) {
      console.error('Falha ao ler o PDF:', error)

      setError(
        'Não foi possível ler este PDF. Verifique se ele abre normalmente ' +
        'e se não exige senha. Depois, tente novamente.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="pdf-reader">
      <h2>Ler uma receita em PDF</h2>

      <p id={`${inputId}-help`}>
        Escolha uma receita com texto selecionável.
        A leitura acontece no seu dispositivo.
      </p>

      <label htmlFor={inputId}>Arquivo da receita</label>

      <input
        id={inputId}
        type="file"
        accept=".pdf,application/pdf"
        aria-describedby={`${inputId}-help`}
        disabled={isLoading}
        onChange={handleFileChange}
      />

      {fileName && <p>Arquivo escolhido: {fileName}</p>}

      <p role="status">
        {isLoading
          ? 'Lendo sua receita…'
          : result
            ? `Extração de texto finalizada. Páginas processadas: ${result.pageCount}.`
            : ''}
      </p>

      {error && <p role="alert">{error}</p>}
      
      {result && !hasRecognizedStitchCounts && (
  <p role="alert">
    Encontramos texto no arquivo, mas não conseguimos identificar
    carreiras com total de pontos. Confira abaixo se as instruções
    da receita apareceram. Elas podem estar em imagens ou escritas
    de uma forma que o aplicativo ainda não reconhece.
  </p>
)}

      {result && (
        <div>
          <label htmlFor={`${inputId}-text`}>Texto extraído da receita</label>

          <p>
            Confira se as instruções aparecem completas e na ordem correta.
            Esta etapa ainda não calcula os pontos.
          </p>

          <textarea
            id={`${inputId}-text`}
            value={result.text}
            readOnly
            rows={14}
          />
        </div>
      )}
    </section>
  )
}