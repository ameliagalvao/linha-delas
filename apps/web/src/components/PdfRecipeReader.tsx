import { useId, useState } from 'react'
import type { ChangeEvent } from 'react'
import { extractPdfText } from '../infrastructure/pdf/extractPdfText'
import type { ExtractedPdfText } from '../infrastructure/pdf/extractPdfText'
import { analyzeRecipeText } from '../domain/recipe/analyzeRecipeText'
import type { RecipeTextAnalysis } from '../domain/recipe/analyzeRecipeText'
import type { CrochetRow } from '../domain/recipe/types'
import { RowStitchCountEditor } from './RowStitchCountEditor'
import { updateRowStitchCount } from '../domain/recipe/updateRowStitchCount'
import { calculateRecipeStitches } from '../domain/recipe/calculateRecipeStitches'
import { AddRecipeRowForm } from './AddRecipeRowForm'
import './PdfRecipeReader.css'

type ReviewedCrochetRow = CrochetRow & {
  id: string
}

export function PdfRecipeReader() {
  const inputId = useId()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const [result, setResult] = useState<ExtractedPdfText | null>(null)

  const [analysis, setAnalysis] =
    useState<RecipeTextAnalysis | null>(null)

  const [reviewedRows, setReviewedRows] =
    useState<ReviewedCrochetRow[]>([])

  const hasRecognizedStitchCounts =
    analysis?.rows.some(row => row.stitchCount !== null) ?? false

  const rowsWithoutStitchCount =
    reviewedRows.filter(row => row.stitchCount === null)
  
  const stitchCalculation = calculateRecipeStitches({
    name: 'Receita em revisão',
    sourceFileName: fileName,
    parts: [
      {
        name: 'Carreiras listadas',
        quantity: 1,
        rows: reviewedRows,
      },
    ],
  })

  function handleStitchCountSave(
    rowId: string,
    stitchCount: number | null,
  ) {
    setReviewedRows(currentRows => {
      const rowIndex = currentRows.findIndex(row => row.id === rowId)

      if (rowIndex === -1) {
        return currentRows
      }

      return updateRowStitchCount(
        currentRows,
        rowIndex,
        stitchCount,
      )
    })
  }

  function handleRowAdd(row: CrochetRow) {
    const newRow: ReviewedCrochetRow = {
      ...row,
      id: crypto.randomUUID(),
    }

    setReviewedRows(currentRows => [...currentRows, newRow])
  }

  function handleRowRemove(row: ReviewedCrochetRow) {
    const confirmed = window.confirm(
      `Remover da revisão a carreira ${row.number}?\n\n` +
      `${row.instruction}\n\n` +
      'Ela deixará de participar da soma. O texto extraído será preservado.',
    )

    if (!confirmed) {
      return
    }

    setReviewedRows(currentRows =>
      currentRows.filter(currentRow => currentRow.id !== row.id),
    )
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]

    if (!file) {
      return
    }

    event.currentTarget.value = ''

    setError('')
    setResult(null)
    setFileName('')
    setAnalysis(null)
    setReviewedRows([])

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

      const extractedAnalysis = analyzeRecipeText(extracted.text)

      setResult(extracted)
      setAnalysis(extractedAnalysis)
      setReviewedRows(
        extractedAnalysis.rows.map(row => ({
          ...row,
          id: crypto.randomUUID(),
        })),
      )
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
            A soma abaixo usa os totais das carreiras listadas, incluindo
            as correções que você aplicar.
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
                Carreiras reconhecidas na extração: {analysis.rows.length}.
                {' '}Carreiras na revisão: {reviewedRows.length}.
                {' '}Confira a lista com o PDF original para identificar
                instruções ausentes ou itens incluídos incorretamente.
              </p>
              <section
                className="recipe-stitch-summary"
                aria-labelledby={`${inputId}-stitch-summary`}
              >
                <h4 id={`${inputId}-stitch-summary`}>
                  Soma dos pontos das carreiras listadas
                </h4>

                <div role="status" aria-atomic="true">
                  {reviewedRows.length === 0 ? (
                    <p>
                      Não há carreiras para calcular. Confira o texto
                      extraído e os trechos não reconhecidos abaixo.
                    </p>
                  ) : stitchCalculation.isComplete ? (
                    <>
                      <p className="recipe-stitch-summary-value">
                        Soma: {stitchCalculation.totalStitches.toLocaleString(
                          'pt-BR',
                        )} pontos.
                      </p>

                      <p>
                        Todas as carreiras listadas possuem um total
                        informado. Confira os valores com o PDF original.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="recipe-stitch-summary-value">
                        Soma parcial: {
                          stitchCalculation.totalStitches.toLocaleString(
                            'pt-BR',
                          )
                        } pontos.
                      </p>

                      <p>
                        Carreiras sem total informado:{' '}
                        {stitchCalculation.unidentifiedRows}.
                        A soma considera apenas os totais preenchidos.
                      </p>
                    </>
                  )}
                </div>

                {reviewedRows.length > 0 && (
                  <p>
                    Cada carreira listada entra uma vez nesta soma.
                    Instruções não reconhecidas e quantidades de partes,
                    como “faça duas vezes”, ainda precisam ser conferidas.
                    Este valor pode não representar o total da peça.
                  </p>
                )}
              </section>

              {reviewedRows.length > 0 && (
                <details>
                  <summary>
                    Conferir e corrigir carreiras ({reviewedRows.length})
                  </summary>

                  <p>
                    Confira cada instrução e total com o PDF original.
                    Remova apenas itens que não devem participar da soma.
                    As alterações ficam apenas nesta sessão e são
                    perdidas ao recarregar a página ou escolher outro arquivo.
                  </p>

                  <ol>
                    {reviewedRows.map((row, index) => (
                      <li key={row.id}>
                        <h4>
                          Item {index + 1} — carreira indicada: {row.number}
                        </h4>

                        <p className="recipe-review-text">
                          {row.instruction}
                        </p>

                        <RowStitchCountEditor
                          stitchCount={row.stitchCount}
                          onSave={value =>
                            handleStitchCountSave(row.id, value)
                          }
                        />

                        <button
                          type="button"
                          className="recipe-remove-button"
                          onClick={() => handleRowRemove(row)}
                          aria-label={
                            `Remover item ${index + 1}, ` +
                            `carreira indicada ${row.number}`
                          }
                        >
                          Remover da revisão
                        </button>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              <details>
                <summary>Adicionar uma carreira que faltou</summary>

                <AddRecipeRowForm onAdd={handleRowAdd} />
              </details>

              {rowsWithoutStitchCount.length > 0 && (
                <details>
                  <summary>
                    Ver carreiras sem total identificado (
                    {rowsWithoutStitchCount.length})
                  </summary>

                  <p>
                    Confira se estes trechos são realmente carreiras de crochê
                    e se o total aparece em outra linha da receita.
                    Para informar o total, abra “Conferir e corrigir totais”
                    acima e localize a mesma instrução.
                  </p>

                  <ul>
                    {rowsWithoutStitchCount.map(row => (
                      <li key={row.id}>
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