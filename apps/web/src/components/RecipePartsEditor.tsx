import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import type { ReviewPart } from '../domain/recipe/buildReviewedRecipe'

type RecipePartsEditorProps = {
  parts: ReviewPart[]
  onSave: (
    partId: string | null,
    name: string,
    quantity: number,
  ) => void
}

export function RecipePartsEditor({
  parts,
  onSave,
}: RecipePartsEditorProps) {
  const formId = useId()

  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [quantityText, setQuantityText] = useState('1')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function resetForm() {
    setEditingId(null)
    setName('')
    setQuantityText('1')
    setError('')
  }

  function handleEdit(part: ReviewPart) {
    setEditingId(part.id)
    setName(part.name)
    setQuantityText(String(part.quantity))
    setError('')
    setMessage('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    const normalizedName = name.trim()
    const normalizedQuantity = quantityText.trim()
    const quantity = Number(normalizedQuantity)

    if (normalizedName === '') {
      setError('Informe um nome para a parte, como Cabeça ou Braços.')
      return
    }

    if (
      !/^\d+$/.test(normalizedQuantity) ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      setError('Informe uma quantidade inteira maior que zero.')
      return
    }

    onSave(editingId, normalizedName, quantity)

    setMessage(
      editingId === null
        ? `Parte ${normalizedName} criada. Agora associe as carreiras a ela.`
        : `Parte ${normalizedName} atualizada.`,
    )

    resetForm()
  }

  return (
    <div>
      <p>
        Crie uma parte para cada conjunto de instruções, como Cabeça,
        Corpo ou Braços. A quantidade indica quantas vezes esse
        conjunto será feito.
      </p>

      <p>
        Para dois braços iguais, use quantidade 2 e associe as
        instruções de um braço. Não cadastre também uma cópia
        dessas mesmas carreiras.
      </p>

      {parts.length > 0 && (
        <ul>
          {parts.map(part => (
            <li key={part.id}>
              <p>
                <strong>{part.name}</strong>
                {' '}— quantidade: {part.quantity}.
              </p>

              <button
                type="button"
                className="recipe-part-button"
                onClick={() => handleEdit(part)}
              >
                Editar parte: {part.name}
              </button>
            </li>
          ))}
        </ul>
      )}

      <form
        className="row-count-editor"
        onSubmit={handleSubmit}
        aria-labelledby={`${formId}-title`}
      >
        <h4 id={`${formId}-title`}>
          {editingId === null ? 'Criar uma parte' : 'Editar a parte'}
        </h4>

        <label htmlFor={`${formId}-name`}>Nome da parte</label>

        <input
          id={`${formId}-name`}
          type="text"
          value={name}
          onChange={event => {
            setName(event.currentTarget.value)
            setError('')
            setMessage('')
          }}
        />

        <label htmlFor={`${formId}-quantity`}>
          Quantidade dessa parte
        </label>

        <input
          id={`${formId}-quantity`}
          type="text"
          inputMode="numeric"
          value={quantityText}
          onChange={event => {
            setQuantityText(event.currentTarget.value)
            setError('')
            setMessage('')
          }}
        />

        <button type="submit">
          {editingId === null ? 'Criar parte' : 'Salvar alterações'}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              resetForm()
              setMessage('')
            }}
          >
            Cancelar edição
          </button>
        )}

        {error && <p role="alert">{error}</p>}

        <p role="status">{message}</p>
      </form>
    </div>
  )
}