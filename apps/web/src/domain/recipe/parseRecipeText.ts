import { analyzeRecipeText } from './analyzeRecipeText'
import type { CrochetRow } from './types'

export function parseRecipeText(text: string): CrochetRow[] {
  return analyzeRecipeText(text).rows
}