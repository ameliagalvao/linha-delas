import { describe, expect, it } from 'vitest'
import { parseRecipeRow } from './parseRecipeRow'

describe('parseRecipeRow', () => {
  it.each([
    [
      'Carreira 3: (1 pb, 1 aum) 6 vezes (18)',
      {
        number: 3,
        instruction: '(1 pb, 1 aum) 6 vezes (18)',
        stitchCount: 18,
      },
    ],
    [
      'Carr. 1: 6 pb no anel mágico (6)',
      {
        number: 1,
        instruction: '6 pb no anel mágico (6)',
        stitchCount: 6,
      },
    ],
    [
      'R2 - 6 aumentos (12)',
      {
        number: 2,
        instruction: '6 aumentos (12)',
        stitchCount: 12,
      },
    ],
    [
      '4. 18 pb',
      null,
    ],
    [
    'Rnd 5: 24 sc (24)',
    {
        number: 5,
        instruction: '24 sc (24)',
        stitchCount: 24,
    },
    ],
    [
    'Row 6 - 24 sc (24)',
    {
        number: 6,
        instruction: '24 sc (24)',
        stitchCount: 24,
    },
    ],
    [
    'Round 7: 30 sc (30)',
    {
        number: 7,
        instruction: '30 sc (30)',
        stitchCount: 30,
    },
    ],
  ])('interpreta a linha "%s"', (line, expectedRow) => {
    expect(parseRecipeRow(line)).toEqual(expectedRow)
  })

  it.each([
    'Materiais: agulha 2.5 mm',
    'Repita por 6 carreiras',
    '',
  ])('ignora a linha que não representa uma carreira: "%s"', (line) => {
    expect(parseRecipeRow(line)).toBeNull()
  })

  it.each(['V1', 'V 1', 'v 1', 'C 1', 'Volta 1'])(
  'reconhece o identificador %s',
  (label) => {
    expect(parseRecipeRow(`${label}: 6 pb no CM (6)`)).toEqual({
      number: 1,
      instruction: '6 pb no CM (6)',
      stitchCount: 6,
    })
  },
)

it('não interpreta um intervalo como uma carreira isolada', () => {
  expect(
    parseRecipeRow('V 7-10: pb em cada pb (24)'),
  ).toBeNull()
})
it.each([
  '1. Leia toda a receita antes de começar a crochetar',
  '6. Tempo estimado para concluir o amigurumi: 6 horas.',
  '1. O primeiro passo é costurar as orelhas à cabeça.',
  '4. E agora puxe outra laçada para fazer um pb.',
])('não assume que uma lista numerada sem total é carreira: "%s"', line => {
  expect(parseRecipeRow(line)).toBeNull()
})

it('mantém uma carreira com marcador mesmo sem total', () => {
  expect(parseRecipeRow('V 1: 6 pb no anel mágico')).toEqual({
    number: 1,
    instruction: '6 pb no anel mágico',
    stitchCount: null,
  })
})

it('reconhece uma carreira numerada com total explícito', () => {
  expect(parseRecipeRow('1. 6 pb no anel mágico (6)')).toEqual({
    number: 1,
    instruction: '6 pb no anel mágico (6)',
    stitchCount: 6,
  })
})
})