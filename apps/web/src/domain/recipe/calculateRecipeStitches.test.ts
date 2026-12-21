import { describe, expect, it } from 'vitest'
import { calculateRecipeStitches } from './calculateRecipeStitches'
import type { CrochetRecipe } from './types'

describe('calculateRecipeStitches', () => {
  it('soma os pontos considerando a quantidade de cada parte', () => {
    const recipe: CrochetRecipe = {
      name: 'Coelhinha',
      sourceFileName: 'coelhinha.pdf',
      parts: [
        {
          name: 'Cabeça',
          quantity: 1,
          rows: [
            {
              number: 1,
              instruction: '6 pb no anel mágico',
              stitchCount: 6,
            },
            {
              number: 2,
              instruction: '6 aumentos',
              stitchCount: 12,
            },
          ],
        },
        {
          name: 'Braços',
          quantity: 2,
          rows: [
            {
              number: 1,
              instruction: '6 pb no anel mágico',
              stitchCount: 6,
            },
            {
              number: 2,
              instruction: '6 aumentos',
              stitchCount: 12,
            },
          ],
        },
      ],
    }

    const result = calculateRecipeStitches(recipe)

    expect(result).toEqual({
      totalStitches: 54,
      unidentifiedRows: 0,
      isComplete: true,
    })
  })

  it('avisa quando uma carreira não possui contagem identificada', () => {
    const recipe: CrochetRecipe = {
      name: 'Ursinho',
      sourceFileName: 'ursinho.pdf',
      parts: [
        {
          name: 'Corpo',
          quantity: 1,
          rows: [
            {
              number: 1,
              instruction: '6 pb no anel mágico',
              stitchCount: 6,
            },
            {
              number: 2,
              instruction: 'instrução não reconhecida',
              stitchCount: null,
            },
          ],
        },
      ],
    }

    const result = calculateRecipeStitches(recipe)

    expect(result).toEqual({
      totalStitches: 6,
      unidentifiedRows: 1,
      isComplete: false,
    })
  })

  it('não considera completo um cálculo sem carreiras', () => {
    const recipe: CrochetRecipe = {
      name: 'Receita sem carreiras reconhecidas',
      sourceFileName: 'receita.pdf',
      parts: [
        {
          name: 'Carreiras listadas',
          quantity: 1,
          rows: [],
        },
      ],
    }

    const result = calculateRecipeStitches(recipe)

    expect(result).toEqual({
      totalStitches: 0,
      unidentifiedRows: 0,
      isComplete: false,
    })
  })
})