import { extractStitchCount } from './extractStitchCount'
import type { CrochetRow } from './types'

const labeledRowPattern =
  /^(?:carreira|carr|round|row|rnd|r)\.?\s*(\d+)\s*[:.-]\s*(.+)$/i

const numberedRowPattern = /^(\d+)\.\s+(.+)$/

export function parseRecipeRow(line: string): CrochetRow | null {
  const normalizedLine = line.trim()

  const match =
    normalizedLine.match(labeledRowPattern) ??
    normalizedLine.match(numberedRowPattern)

  if (!match) {
    return null
  }

  const number = Number(match[1])
  const instruction = match[2].trim()

  return {
    number,
    instruction,
    stitchCount: extractStitchCount(instruction),
  }
}