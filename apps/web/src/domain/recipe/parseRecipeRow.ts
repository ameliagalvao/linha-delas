import { extractStitchCount } from './extractStitchCount'
import type { CrochetRow } from './types'

const labeledRowPattern =
  /^(?:carreira|carr|round|row|rnd|volta|r|v|c)\.?\s*(\d+)\s*[:.-]\s*(.+)$/i

const numberedRowPattern = /^(\d+)\.\s+(.+)$/

const rowRangePattern =
  /^(?:[a-z]+\.?\s*)?\d+\s*[-–—]\s*\d+\s*[:.-]/i

export function parseRecipeRow(line: string): CrochetRow | null {
  const normalizedLine = line.trim()

  if (rowRangePattern.test(normalizedLine)) {
    return null
  }

  const labeledMatch = normalizedLine.match(labeledRowPattern)
  const numberedMatch = normalizedLine.match(numberedRowPattern)
  const match = labeledMatch ?? numberedMatch

  if (!match) {
    return null
  }

  const number = Number(match[1])
  const instruction = match[2].trim()
  const stitchCount = extractStitchCount(instruction)

  if (!labeledMatch && stitchCount === null) {
    return null
  }

  return {
    number,
    instruction,
    stitchCount,
  }
}