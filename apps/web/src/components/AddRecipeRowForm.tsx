import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import type { CrochetRow } from '../domain/recipe/types'

type AddRecipeRowFormProps = {
  onAdd: (row: CrochetRow) => void
}

export function AddRecipeRowForm({
  onAdd,
}: AddRecipeRowFormProps) {
  const formId = useId()

  const [numberText, setNumberText] = useState('')
  const [instruction, setInstruction] = useState('')
  const [countText, setCountText] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function clearFeedback() {
    setError('')
    setMessage('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    clearFeedback()

    const normalizedNumber = numberText.trim()
    const normalizedInstruction = instruction.trim()
    const normalizedCount = countText.trim()

    const number = Number(normalizedNumber)

    if (
      !/^\d+$/.test(normalizedNumber) ||
      !Number.isSafeInteger(number) ||
      number < 1
    ) {
      setError('Informe um número inteiro de carreira maior que zero.')
      return
    }

    if (normalizedInstruction === '') {
      setError('Escreva a instrução da carreira conforme a receita.')
      return
    }

    let stitchCount: number | null = null

    if (normalizedCount !== '') {
      const value = Number(normalizedCount)

      if (
        !/^\d+$/.test(normalizedCount) ||
        !Number.isSafeInteger(value)
      ) {
        setError(
          'O total de pontos deve ser um número inteiro não negativo.',
        )
        return
      }

      stitchCount = value
    }

    onAdd({
      number,
      instruction: normalizedInstruction,
      stitchCount,
    })

    setNumberText('')
    setInstruction('')
    setCountText('')
    setMessage(`Carreira ${number} adicionada ao final da lista.`)
  }

  return (
    <form
      className="row-count-editor"
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-title`}
    >
      <h4 id={`${formId}-title`}>Adicionar uma carreira</h4>

      <p>
        Use este formulário quando uma carreira não aparecer na lista.
        Confira antes para evitar contar a mesma carreira duas vezes.
      </p>

      <label htmlFor={`${formId}-number`}>
        Número indicado na receita
      </label>

      <input
        id={`${formId}-number`}
        type="text"
        inputMode="numeric"
        value={numberText}
        onChange={event => {
          setNumberText(event.currentTarget.value)
          clearFeedback()
        }}
      />

      <label htmlFor={`${formId}-instruction`}>
        Instrução da carreira
      </label>

      <textarea
        id={`${formId}-instruction`}
        rows={3}
        value={instruction}
        onChange={event => {
          setInstruction(event.currentTarget.value)
          clearFeedback()
        }}
      />

      <label htmlFor={`${formId}-count`}>
        Total de pontos
      </label>

      <p id={`${formId}-count-help`}>
        Deixe vazio se não souber. Zero significa nenhum ponto.
      </p>

      <input
        id={`${formId}-count`}
        type="text"
        inputMode="numeric"
        aria-describedby={`${formId}-count-help`}
        value={countText}
        onChange={event => {
          setCountText(event.currentTarget.value)
          clearFeedback()
        }}
      />

      <button type="submit">Adicionar carreira</button>

      {error && <p role="alert">{error}</p>}

      <p role="status">{message}</p>
    </form>
  )
}