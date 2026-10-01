import { describe, expect, it } from 'vitest'
import { extractStitchCount } from './extractStitchCount'

describe('extractStitchCount', () => {
  it.each([
    ['Carr 1: 6 pb no anel mágico (6)', 6],
    ['Carr 3: (1 pb, 1 aum) 6 vezes (18)', 18],
    ['10 pb (10).', 10],
  ])(
    'extrai a contagem declarada de "%s"',
    (instruction, expectedCount) => {
      expect(extractStitchCount(instruction)).toBe(expectedCount)
    },
  )

  it.each([
    'Carr 4: 18 pb',
    'Repita por 6 carreiras',
    'Use agulha de 2.5 mm',
    '',
  ])(
    'retorna null quando não existe contagem explícita em "%s"',
    (instruction) => {
      expect(extractStitchCount(instruction)).toBeNull()
    },
  )
})