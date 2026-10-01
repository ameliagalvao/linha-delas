import { parseRecipeRow } from './parseRecipeRow'
import type { CrochetRow } from './types'

export function parseRecipeText(text: string): CrochetRow[] {
  return text
    .split(/\r?\n/)
    .map((line) => parseRecipeRow(line))
    .filter((row): row is CrochetRow => row !== null)
}