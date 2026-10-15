import { describe, expect, it } from 'vitest'
import { parseRecipeRowRange } from './parseRecipeRowRange'

describe('parseRecipeRowRange', () => {
  it('expande o intervalo incluindo a primeira e a última carreira', () => {
    const rows = parseRecipeRowRange(
      'V 7-10: pb em cada pb (24)',
    )

    expect(rows).toEqual([
      {
        number: 7,
        instruction: 'pb em cada pb (24)',
        stitchCount: 24,
      },
      {
        number: 8,
        instruction: 'pb em cada pb (24)',
        stitchCount: 24,
      },
      {
        number: 9,
        instruction: 'pb em cada pb (24)',
        stitchCount: 24,
      },
      {
        number: 10,
        instruction: 'pb em cada pb (24)',
        stitchCount: 24,
      },
    ])
  })

  it.each([
  'V7-10: pb em cada pb (24)',
  'v 7 - 10: pb em cada pb (24)',
  'Carreira 7-10: pb em cada pb (24)',
  'Carr. 7-10: pb em cada pb (24)',
  'C 7-10: pb em cada pb (24)',
  'Volta 7-10: pb em cada pb (24)',
  'R 7-10: pb em cada pb (24)',
  'Rnd 7-10: pb em cada pb (24)',
  'Row 7-10: pb em cada pb (24)',
  'Round 7-10: pb em cada pb (24)',
  'V 7–10: pb em cada pb (24)',
  'V 7—10: pb em cada pb (24)',
  '7-10. pb em cada pb (24)',
])('interpreta o intervalo em "%s"', line => {
  const rows = parseRecipeRowRange(line)

  expect(rows.map(row => row.number)).toEqual([7, 8, 9, 10])
  expect(rows.map(row => row.stitchCount)).toEqual([24, 24, 24, 24])
  expect(rows.every(
    row => row.instruction === 'pb em cada pb (24)',
  )).toBe(true)
})

it.each([
  'V 10-7: pb em cada pb (24)',
  'V 0-3: pb em cada pb (24)',
  'V 7: pb em cada pb (24)',
  'Materiais necessários',
])('não expande uma linha sem intervalo válido: "%s"', line => {
  expect(parseRecipeRowRange(line)).toEqual([])
})

it('mantém contagens ausentes como null em todas as carreiras', () => {
  const rows = parseRecipeRowRange(
    'V 7-8: pb em cada pb',
  )

  expect(rows).toEqual([
    {
      number: 7,
      instruction: 'pb em cada pb',
      stitchCount: null,
    },
    {
      number: 8,
      instruction: 'pb em cada pb',
      stitchCount: null,
    },
  ])
})

it('gera uma única carreira quando início e fim são iguais', () => {
  const rows = parseRecipeRowRange(
    'V 7-7: pb em cada pb (24)',
  )

  expect(rows).toEqual([
    {
      number: 7,
      instruction: 'pb em cada pb (24)',
      stitchCount: 24,
    },
  ])
})
})