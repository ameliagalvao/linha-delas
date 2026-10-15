import { extractStitchCount } from './extractStitchCount'
import type { CrochetRow } from './types'

const rowRangePattern =
  /^(?:(?:carreira|carr|round|row|rnd|volta|r|v|c)\.?\s*)?(\d+)\s*[-–—]\s*(\d+)\s*[:.-]\s*(.+)$/i

export function parseRecipeRowRange(line: string): CrochetRow[] {
  const match = line.trim().match(rowRangePattern)

  if (!match) {
    return []
  }

  const firstRow = Number(match[1])
  const lastRow = Number(match[2])
  const instruction = match[3].trim()

  if (
    !Number.isSafeInteger(firstRow) ||
    !Number.isSafeInteger(lastRow) ||
    firstRow < 1 ||
    lastRow < firstRow
  ) {
    return []
  }

  const stitchCount = extractStitchCount(instruction)
  const rows: CrochetRow[] = []

  for (let number = firstRow; number <= lastRow; number++) {
    rows.push({
      number,
      instruction,
      stitchCount,
    })
  }

  return rows
}