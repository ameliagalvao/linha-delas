import { describe, expect, it } from 'vitest'
import { parseRecipeText } from './parseRecipeText'

describe('parseRecipeText', () => {
  it('extrai somente as carreiras de um bloco de texto', () => {
    const text = `
      Cabeça

      Materiais: agulha 2.5 mm
      Carr. 1: 6 pb no anel mágico (6)
      Carreira 2: 6 aumentos (12)
      Rnd 3: (1 sc, 1 inc) 6 vezes (18)
      Arremate e corte o fio.
    `

    expect(parseRecipeText(text)).toEqual([
      {
        number: 1,
        instruction: '6 pb no anel mágico (6)',
        stitchCount: 6,
      },
      {
        number: 2,
        instruction: '6 aumentos (12)',
        stitchCount: 12,
      },
      {
        number: 3,
        instruction: '(1 sc, 1 inc) 6 vezes (18)',
        stitchCount: 18,
      },
    ])
  })

  it('retorna uma lista vazia quando não encontra carreiras', () => {
    const text = `
      Materiais
      Agulha 2.5 mm
      Enchimento
    `

    expect(parseRecipeText(text)).toEqual([])
  })

  it('combina carreiras isoladas e intervalos na ordem do texto', () => {
  const text = [
    'Cabeça',
    'V 6: pb em cada pb (24)',
    'V 7-10: pb em cada pb (24)',
    'V 11: (2 pb, dim) repetir (18)',
  ].join('\n')

  const rows = parseRecipeText(text)

  expect(rows.map(row => row.number)).toEqual([
    6, 7, 8, 9, 10, 11,
  ])

  expect(rows.map(row => row.stitchCount)).toEqual([
    24, 24, 24, 24, 24, 18,
  ])
})
})