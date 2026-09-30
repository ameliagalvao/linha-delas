export interface CrochetRow {
  number: number
  instruction: string
  stitchCount: number | null
}

export interface RecipePart {
  name: string
  quantity: number
  rows: CrochetRow[]
}

export interface CrochetRecipe {
  name: string
  sourceFileName: string
  parts: RecipePart[]
}