import type { CrochetRow } from './types'

export function updateRowStitchCount<T extends CrochetRow>(
  rows: T[],
  rowIndex: number,
  stitchCount: number | null,
): T[] {
  if (
    !Number.isSafeInteger(rowIndex) ||
    rowIndex < 0 ||
    rowIndex >= rows.length
  ) {
    throw new RangeError('A posição deve indicar uma carreira existente.')
  }

  if (
    stitchCount !== null &&
    (!Number.isSafeInteger(stitchCount) || stitchCount < 0)
  ) {
    throw new RangeError(
      'O total de pontos deve ser um inteiro não negativo ou null.',
    )
  }

  return rows.map((row, index) => {
    if (index !== rowIndex) {
      return row
    }

    return {
      ...row,
      stitchCount,
    }
  })
}