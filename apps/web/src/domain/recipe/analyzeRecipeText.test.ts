import { describe, expect, it } from 'vitest'
import { analyzeRecipeText } from './analyzeRecipeText'

describe('analyzeRecipeText', () => {
  it('preserva linhas não reconhecidas e sua posição no texto', () => {
    const text = [
      'Cabeça',
      'V 1: 6 pb no anel mágico (6)',
      '',
      'Repetir a carreira anterior mais duas vezes',
    ].join('\n')

    const result = analyzeRecipeText(text)

    expect(result.rows).toEqual([
      {
        number: 1,
        instruction: '6 pb no anel mágico (6)',
        stitchCount: 6,
      },
    ])

    expect(result.unrecognizedLines).toEqual([
      {
        lineNumber: 1,
        text: 'Cabeça',
      },
      {
        lineNumber: 4,
        text: 'Repetir a carreira anterior mais duas vezes',
      },
    ])
  })
  it('expande intervalos sem classificá-los como linhas não reconhecidas', () => {
  const result = analyzeRecipeText(
    'V 7-10: pb em cada pb (24)',
  )

  expect(result.rows.map(row => row.number)).toEqual([
    7, 8, 9, 10,
  ])
  expect(result.rows.map(row => row.stitchCount)).toEqual([
    24, 24, 24, 24,
  ])
  expect(result.unrecognizedLines).toEqual([])
})

it('mantém uma carreira reconhecida sem total com contagem null', () => {
  const result = analyzeRecipeText('V 2: pb em cada pb')

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: 'pb em cada pb',
      stitchCount: null,
    },
  ])
  expect(result.unrecognizedLines).toEqual([])
})

it('preserva texto e posição com quebras de linha do Windows', () => {
  const text = [
    'V 1: 6 pb no anel mágico (6)',
    '   ',
    '  Repetir mais duas vezes  ',
  ].join('\r\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toHaveLength(1)
  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 3,
      text: '  Repetir mais duas vezes  ',
    },
  ])
})

it('preserva um intervalo invertido para revisão', () => {
  const result = analyzeRecipeText(
    'V 10-7: pb em cada pb (24)',
  )

  expect(result.rows).toEqual([])
  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 1,
      text: 'V 10-7: pb em cada pb (24)',
    },
  ])
})
it('preserva para revisão uma carreira numerada sem total explícito', () => {
  const result = analyzeRecipeText('4. 18 pb')

  expect(result.rows).toEqual([])
  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 1,
      text: '4. 18 pb',
    },
  ])
})
it('associa um total isolado à carreira com marcador imediatamente anterior', () => {
  const instruction =
    '(2 pb, aum) 3 vezes, 3 pb, (pb, dim) 6 vezes, ' +
    '3 pb, (2 pb, aum) 3 vezes'

  const text = [
    `V 21: ${instruction}`,
    '(42)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 21,
      instruction: `${instruction} (42)`,
      stitchCount: 42,
    },
  ])

  expect(result.unrecognizedLines).toEqual([])
})
it('não associa um total isolado quando há outro texto entre ele e a carreira', () => {
  const text = [
    'V 21: pb em cada pb',
    'Observação sobre a montagem',
    '(42)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 21,
      instruction: 'pb em cada pb',
      stitchCount: null,
    },
  ])

  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 2,
      text: 'Observação sobre a montagem',
    },
    {
      lineNumber: 3,
      text: '(42)',
    },
  ])
})
it('une uma repetição na linha seguinte à carreira sem total', () => {
  const text = [
    'V 2: (1 pb, 1 aum)',
    '6 vezes (18)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: '(1 pb, 1 aum) 6 vezes (18)',
      stitchCount: 18,
    },
  ])

  expect(result.unrecognizedLines).toEqual([])
})
it('não une uma repetição separada por uma linha em branco', () => {
  const text = [
    'V 2: (1 pb, 1 aum)',
    '',
    '6 vezes (18)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: '(1 pb, 1 aum)',
      stitchCount: null,
    },
  ])

  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 3,
      text: '6 vezes (18)',
    },
  ])
})

it('não incorpora uma observação com número entre parênteses', () => {
  const text = [
    'V 2: (1 pb, 1 aum)',
    'Veja a montagem na página (18)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: '(1 pb, 1 aum)',
      stitchCount: null,
    },
  ])

  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 2,
      text: 'Veja a montagem na página (18)',
    },
  ])
})
it('une uma continuação de pontos sem incorporar a próxima carreira', () => {
  const text = [
    'V 2: 6 pb,',
    '6 aum (18)',
    'V 3: 18 pb (18)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: '6 pb, 6 aum (18)',
      stitchCount: 18,
    },
    {
      number: 3,
      instruction: '18 pb (18)',
      stitchCount: 18,
    },
  ])

  expect(result.unrecognizedLines).toEqual([])
})
it('preserva uma lista de pontos quando a carreira anterior não termina em vírgula', () => {
  const text = [
    'V 2: 6 pb',
    '6 aum (18)',
  ].join('\n')

  const result = analyzeRecipeText(text)

  expect(result.rows).toEqual([
    {
      number: 2,
      instruction: '6 pb',
      stitchCount: null,
    },
  ])

  expect(result.unrecognizedLines).toEqual([
    {
      lineNumber: 2,
      text: '6 aum (18)',
    },
  ])
})
})