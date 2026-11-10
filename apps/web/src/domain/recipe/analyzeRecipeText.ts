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

    // A associação só pode acontecer na linha imediatamente seguinte.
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