import { parseRecipeRow } from './parseRecipeRow'
import { parseRecipeRowRange } from './parseRecipeRowRange'
import type { CrochetRow } from './types'

export type UnrecognizedRecipeLine = {
  lineNumber: number
  text: string
}

export type RecipeTextAnalysis = {
  rows: CrochetRow[]
  unrecognizedLines: UnrecognizedRecipeLine[]
}

const isolatedStitchCountPattern = /^\((\d+)\)\s*[.!]?$/

const repetitionContinuationPattern =
  /^\d+\s+vezes\s+\((\d+)\)\s*[.!]?$/i

const stitchListContinuationPattern =
  /^(?:\d+\s+(?:pb|aum|dim)\s*,\s*)*\d+\s+(?:pb|aum|dim)\s+\((\d+)\)\s*[.!]?$/i

export function analyzeRecipeText(
  text: string,
): RecipeTextAnalysis {
  const rows: CrochetRow[] = []
  const unrecognizedLines: UnrecognizedRecipeLine[] = []

  const lines = text.split(/\r?\n/)

  let pendingRow: CrochetRow | null = null

  lines.forEach((line, index) => {
    const normalizedLine = line.trim()
    const isolatedCount = normalizedLine.match(
      isolatedStitchCountPattern,
    )

    if (pendingRow !== null && isolatedCount !== null) {
      pendingRow.instruction += ` ${normalizedLine}`
      pendingRow.stitchCount = Number(isolatedCount[1])
      pendingRow = null
      return
    }

    const repetitionContinuation = normalizedLine.match(
      repetitionContinuationPattern,
    )

    if (
      pendingRow !== null &&
      pendingRow.instruction.trim().endsWith(')') &&
      repetitionContinuation !== null
    ) {
      pendingRow.instruction += ` ${normalizedLine}`
      pendingRow.stitchCount = Number(repetitionContinuation[1])
      pendingRow = null
      return
    }

    const stitchListContinuation = normalizedLine.match(
      stitchListContinuationPattern,
    )

    if (
      pendingRow !== null &&
      pendingRow.instruction.trim().endsWith(',') &&
      stitchListContinuation !== null
    ) {
      pendingRow.instruction += ` ${normalizedLine}`
      pendingRow.stitchCount = Number(stitchListContinuation[1])
      pendingRow = null
      return
    }

    // Sem uma continuação reconhecida, encerra a associação.
    pendingRow = null

    if (!normalizedLine) {
      return
    }

    const rangeRows = parseRecipeRowRange(line)

    if (rangeRows.length > 0) {
      rows.push(...rangeRows)
      return
    }

    const row = parseRecipeRow(line)

    if (row !== null) {
      rows.push(row)

      if (row.stitchCount === null) {
        pendingRow = row
      }

      return
    }

    unrecognizedLines.push({
      lineNumber: index + 1,
      text: line,
    })
  })

  return {
    rows,
    unrecognizedLines,
  }
}