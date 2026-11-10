import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'
import { extractPdfText } from '../infrastructure/pdf/extractPdfText'
import type { ExtractedPdfText } from '../infrastructure/pdf/extractPdfText'
import { analyzeRecipeText } from '../domain/recipe/analyzeRecipeText'
import './PdfRecipeReader.css'

export function PdfRecipeReader() {
  const inputId = useId()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState<ExtractedPdfText | null>(null)
  
  const analysis = result
    ? analyzeRecipeText(result.text)
    : null

  const hasRecognizedStitchCounts =
    analysis?.rows.some(row => row.stitchCount !== null) ?? false

  const rowsWithoutStitchCount =
    analysis?.rows.filter(row => row.stitchCount === null) ?? []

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
          {analysis && (
            <div className="recipe-review">
              <h3>Conferência da leitura</h3>

              <p>
                Carreiras reconhecidas: {analysis.rows.length}.
                Confira o resultado com a receita original: reconhecer
                carreiras não garante que todas as instruções foram lidas.
              </p>

              {rowsWithoutStitchCount.length > 0 && (
                <details>
                  <summary>
                    Ver carreiras sem total identificado (
                    {rowsWithoutStitchCount.length})
                  </summary>

                  <p>
                    Confira se estes trechos são realmente carreiras de crochê
                    e se o total aparece em outra linha da receita.
                  </p>

                  <ul>
                    {rowsWithoutStitchCount.map((row, index) => (
                      <li key={index}>
                        <strong>Carreira indicada: {row.number}</strong>
                        <p className="recipe-review-text">
                          {row.instruction}
                        </p>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              {analysis.unrecognizedLines.length > 0 ? (
                <details>
                  <summary>
                    Ver trechos não reconhecidos como carreiras (
                    {analysis.unrecognizedLines.length})
                  </summary>

                  <p>
                    Estes trechos podem conter títulos, observações ou
                    instruções importantes. Eles ainda não foram
                    interpretados como carreiras.
                  </p>

                  <p>
                    Os números indicam as linhas do texto extraído,
                    não as linhas da página original do PDF.
                  </p>

                  <ul>
                    {analysis.unrecognizedLines.map(line => (
                      <li key={line.lineNumber}>
                        <strong>Linha {line.lineNumber}</strong>
                        <p className="recipe-review-text">{line.text}</p>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <p>
                  Nenhum trecho de texto ficou sem reconhecimento como
                  carreira. Ainda é necessário conferir as contagens
                  e a integridade da leitura com o PDF original.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  )
}