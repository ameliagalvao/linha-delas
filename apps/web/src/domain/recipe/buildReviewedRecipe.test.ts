import { describe, expect, it } from 'vitest'
import { buildReviewedRecipe } from './buildReviewedRecipe'
import type {
  ReviewedCrochetRow,
  ReviewPart,
} from './buildReviewedRecipe'
import { calculateRecipeStitches } from './calculateRecipeStitches'

describe('buildReviewedRecipe', () => {
  it('separa carreiras com o mesmo número e considera as quantidades', () => {
    const rows: ReviewedCrochetRow[] = [
      {
        id: 'row-1',
        partId: 'head',
        number: 1,
        instruction: '6 pb',
        stitchCount: 6,
      },
      {
        id: 'row-2',
        partId: 'arms',
        number: 1,
        instruction: '8 pb',
        stitchCount: 8,
      },
      {
        id: 'row-3',
        partId: null,
        number: 1,
        instruction: '4 pb',
        stitchCount: 4,
      },
    ]

    const parts: ReviewPart[] = [
      { id: 'head', name: 'Cabeça', quantity: 1 },
      { id: 'arms', name: 'Braços', quantity: 2 },
    ]

    const recipe = buildReviewedRecipe(rows, parts, 'teste.pdf')

    expect(recipe.sourceFileName).toBe('teste.pdf')
    expect(recipe.parts.map(part => part.rows)).toEqual([
      [rows[0]],
      [rows[1]],
      [rows[2]],
    ])

    expect(calculateRecipeStitches(recipe)).toEqual({
      totalStitches: 26,
      unidentifiedRows: 0,
      isComplete: true,
    })

    expect(rows[2].partId).toBeNull()
    expect(parts).toHaveLength(2)
  })

  it('mantém pendente uma carreira sem total em uma parte repetida', () => {
    const rows: ReviewedCrochetRow[] = [
      {
        id: 'row-1',
        partId: 'arms',
        number: 1,
        instruction: '6 pb',
        stitchCount: 6,
      },
      {
        id: 'row-2',
        partId: 'arms',
        number: 2,
        instruction: 'Instrução sem total',
        stitchCount: null,
      },
    ]

    const recipe = buildReviewedRecipe(
      rows,
      [{ id: 'arms', name: 'Braços', quantity: 2 }],
      'teste.pdf',
    )

    expect(calculateRecipeStitches(recipe)).toEqual({
      totalStitches: 12,
      unidentifiedRows: 1,
      isComplete: false,
    })
  })

  it.each([0, -1, 1.5, NaN, Infinity])(
    'rejeita a quantidade inválida %s',
    quantity => {
      expect(() =>
        buildReviewedRecipe(
          [],
          [{ id: 'arms', name: 'Braços', quantity }],
          'teste.pdf',
        ),
      ).toThrow(RangeError)
    },
  )

  it('rejeita uma associação com parte inexistente', () => {
    expect(() =>
      buildReviewedRecipe(
        [
          {
            id: 'row-1',
            partId: 'missing',
            number: 1,
            instruction: '6 pb',
            stitchCount: 6,
          },
        ],
        [],
        'teste.pdf',
      ),
    ).toThrow('A carreira indica uma parte inexistente.')
  })

  it('rejeita identificadores de partes duplicados', () => {
    expect(() =>
      buildReviewedRecipe(
        [],
        [
          { id: 'same', name: 'Cabeça', quantity: 1 },
          { id: 'same', name: 'Braços', quantity: 2 },
        ],
        'teste.pdf',
      ),
    ).toThrow('As partes devem ter identificadores diferentes.')
  })
})