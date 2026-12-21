import { describe, expect, it } from 'vitest'
import { updateRowStitchCount } from './updateRowStitchCount'
import type { CrochetRow } from './types'

describe('updateRowStitchCount', () => {
  it('atualiza apenas a posição escolhida sem modificar a lista original', () => {
    const rows: CrochetRow[] = [
      {
        number: 1,
        instruction: '6 pb no anel mágico',
        stitchCount: null,
      },
      {
        number: 1,
        instruction: '8 pb no anel mágico',
        stitchCount: null,
      },
    ]

    const updatedRows = updateRowStitchCount(rows, 1, 8)

    expect(updatedRows).toEqual([
      {
        number: 1,
        instruction: '6 pb no anel mágico',
        stitchCount: null,
      },
      {
        number: 1,
        instruction: '8 pb no anel mágico',
        stitchCount: 8,
      },
    ])

    expect(updatedRows).not.toBe(rows)
    expect(rows[0].stitchCount).toBeNull()
    expect(rows[1].stitchCount).toBeNull()
  })

  it.each([0, null])(
  'permite atualizar o total para %s',
  stitchCount => {
    const rows: CrochetRow[] = [
      {
        number: 1,
        instruction: '6 pb no anel mágico (6)',
        stitchCount: 6,
      },
    ]

    const updatedRows = updateRowStitchCount(rows, 0, stitchCount)

    expect(updatedRows[0].stitchCount).toBe(stitchCount)
    expect(rows[0].stitchCount).toBe(6)
  },
)

it.each([-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
  'rejeita o total inválido %s',
  stitchCount => {
    const rows: CrochetRow[] = [
      {
        number: 1,
        instruction: '6 pb no anel mágico',
        stitchCount: null,
      },
    ]

    expect(() =>
      updateRowStitchCount(rows, 0, stitchCount),
    ).toThrow(RangeError)

    expect(rows[0].stitchCount).toBeNull()
  },
)

it.each([-1, 1, 0.5, NaN, Infinity])(
  'rejeita a posição inválida %s',
  rowIndex => {
    const rows: CrochetRow[] = [
      {
        number: 1,
        instruction: '6 pb no anel mágico',
        stitchCount: null,
      },
    ]

    expect(() =>
      updateRowStitchCount(rows, rowIndex, 6),
    ).toThrow(RangeError)

    expect(rows[0].stitchCount).toBeNull()
  },
)

it('rejeita uma atualização em uma lista vazia', () => {
  expect(() =>
    updateRowStitchCount([], 0, 6),
  ).toThrow(RangeError)
})

it('preserva os identificadores ao atualizar uma carreira', () => {
    const rows = [
      {
        id: 'cabeca-1',
        number: 1,
        instruction: '6 pb no anel mágico',
        stitchCount: null,
      },
      {
        id: 'braco-1',
        number: 1,
        instruction: '8 pb no anel mágico',
        stitchCount: null,
      },
    ]

    const updatedRows = updateRowStitchCount(rows, 1, 8)

    expect(updatedRows.map(row => row.id)).toEqual([
      'cabeca-1',
      'braco-1',
    ])
    expect(updatedRows[0]).toBe(rows[0])
    expect(updatedRows[1]).toEqual({
      id: 'braco-1',
      number: 1,
      instruction: '8 pb no anel mágico',
      stitchCount: 8,
    })
    expect(rows[1].stitchCount).toBeNull()
  })
})