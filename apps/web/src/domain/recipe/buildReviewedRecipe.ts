import type { CrochetRecipe, CrochetRow } from './types'

export type ReviewedCrochetRow = CrochetRow & {
  id: string
  partId: string | null
}

export type ReviewPart = {
  id: string
  name: string
  quantity: number
}

export function buildReviewedRecipe(
  rows: ReviewedCrochetRow[],
  parts: ReviewPart[],
  sourceFileName: string,
): CrochetRecipe {
  const partIds = new Set(parts.map(part => part.id))

  if (partIds.size !== parts.length) {
    throw new Error('As partes devem ter identificadores diferentes.')
  }

  for (const part of parts) {
    if (
      !Number.isSafeInteger(part.quantity) ||
      part.quantity < 1
    ) {
      throw new RangeError(
        'A quantidade da parte deve ser um inteiro maior que zero.',
      )
    }
  }

  for (const row of rows) {
    if (row.partId !== null && !partIds.has(row.partId)) {
      throw new Error('A carreira indica uma parte inexistente.')
    }
  }

  const recipeParts = parts.map(part => ({
    name: part.name,
    quantity: part.quantity,
    rows: rows.filter(row => row.partId === part.id),
  }))

  const unassignedRows = rows.filter(row => row.partId === null)

  if (unassignedRows.length > 0) {
    recipeParts.push({
      name: 'Carreiras sem parte definida',
      quantity: 1,
      rows: unassignedRows,
    })
  }

  return {
    name: 'Receita em revisão',
    sourceFileName,
    parts: recipeParts,
  }
}