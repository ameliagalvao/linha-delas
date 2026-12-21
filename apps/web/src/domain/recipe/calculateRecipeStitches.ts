import type { CrochetRecipe } from './types'

export interface RecipeStitchCalculation {
  totalStitches: number
  unidentifiedRows: number
  isComplete: boolean
}

export function calculateRecipeStitches(
  recipe: CrochetRecipe,
): RecipeStitchCalculation {
  let totalStitches = 0
  let unidentifiedRows = 0
  let rowCount = 0

  for (const part of recipe.parts) {
    for (const row of part.rows) {
      rowCount += 1

      if (row.stitchCount === null) {
        unidentifiedRows += 1
        continue
      }

      totalStitches += row.stitchCount * part.quantity
    }
  }

  return {
    totalStitches,
    unidentifiedRows,
    isComplete: rowCount > 0 && unidentifiedRows === 0,
  }
}