import { parseRecipeRow } from './parseRecipeRow'
import { parseRecipeRowRange } from './parseRecipeRowRange'
import type { CrochetRow } from './types'

export function parseRecipeText(text: string): CrochetRow[] {
  return text.split(/\r?\n/).flatMap(line => {
    const rangeRows = parseRecipeRowRange(line)

    if (rangeRows.length > 0) {
      return rangeRows
    }

    const row = parseRecipeRow(line)

    return row ? [row] : []
  })
}