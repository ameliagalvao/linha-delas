import { useId, useState } from 'react'
import type { FormEvent } from 'react'

type RowStitchCountEditorProps = {
  stitchCount: number | null
  onSave: (value: number | null) => void
}

export function RowStitchCountEditor({
  stitchCount,
  onSave,
}: RowStitchCountEditorProps) {
  const inputId = useId()
  const [draft, setDraft] = useState(
    stitchCount === null ? '' : String(stitchCount),
  )
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    const text = draft.trim()

    if (text === '') {
      onSave(null)
      setDraft('')
      setMessage('Total marcado como não informado.')
      return
    }

    const value = Number(text)

    if (!/^\d+$/.test(text) || !Number.isSafeInteger(value)) {
      setError('Digite um número inteiro não negativo, como 18.')
      return
    }

    onSave(value)
    setDraft(String(value))
    setMessage(`Total atualizado para ${value} pontos.`)
  }

  return (
    <form className="row-count-editor" onSubmit={handleSubmit}>
      <label htmlFor={inputId}>Total de pontos da carreira</label>

      <p id={`${inputId}-help`}>
        Deixe vazio se não souber. Zero significa nenhum ponto.
      </p>

      <input
        id={inputId}
        type="text"
        inputMode="numeric"
        value={draft}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error
            ? `${inputId}-help ${inputId}-error`
            : `${inputId}-help`
        }
        onChange={event => {
          setDraft(event.currentTarget.value)
          setError('')
          setMessage('')
        }}
      />

      <button type="submit">Aplicar total</button>

      <p>
        Total aplicado: {stitchCount === null
          ? 'não informado'
          : `${stitchCount} pontos`}.
      </p>

      {error && (
        <p id={`${inputId}-error`} role="alert">
          {error}
        </p>
      )}

      <p role="status">{message}</p>
    </form>
  )
}