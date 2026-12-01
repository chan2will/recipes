import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRecipe } from '../api/recipes.js'
import './CreateRecipe.css'

export function CreateRecipe() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const createRecipeMutation = useMutation({
    mutationFn: () => createRecipe({ title, ingredients, imageUrl }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'], exact: false })
      setTitle('')
      setIngredients('')
      setImageUrl('')
    },
    onError: (error) => {
      console.error('Error creating recipe:', error)
    },
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    createRecipeMutation.mutate()
  }
  return (
    <form className='create-recipe' onSubmit={handleSubmit}>
      <header className='create-recipe__header'>
        <p className='create-recipe__eyebrow'>Share something delicious</p>
        <h2>Create a recipe</h2>
        <p>Add the details below to share your recipe with everyone.</p>
      </header>
      <div className='create-recipe__field'>
        <label htmlFor='create-title'>
          Recipe title <span aria-hidden='true'>*</span>
        </label>
        <input
          type='text'
          id='create-title'
          name='create-title'
          value={title}
          placeholder='e.g. Sunday morning pancakes'
          required
          onChange={(e) => {
            setTitle(e.target.value)
            createRecipeMutation.reset()
          }}
        />
      </div>
      <div className='create-recipe__field'>
        <label htmlFor='create-ingredients'>Ingredients</label>
        <textarea
          id='create-ingredients'
          name='create-ingredients'
          value={ingredients}
          placeholder='List ingredients and any helpful notes'
          rows={5}
          onChange={(e) => setIngredients(e.target.value)}
        />
      </div>
      <div className='create-recipe__field'>
        <label htmlFor='create-image-url'>Image URL</label>
        <input
          type='url'
          id='create-image-url'
          name='imageUrl'
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder='https://example.com/image.jpg'
        />
      </div>
      {imageUrl && (
        <img
          className='create-recipe__preview'
          src={imageUrl}
          alt={title ? `${title} recipe` : 'Recipe preview'}
        />
      )}
      <button
        className='create-recipe__submit'
        type='submit'
        disabled={!title.trim() || createRecipeMutation.isPending}
      >
        {createRecipeMutation.isPending ? 'Creating...' : 'Create recipe'}
      </button>
      {createRecipeMutation.isSuccess && (
        <p
          className='create-recipe__message create-recipe__message--success'
          role='status'
        >
          Recipe created!
        </p>
      )}
      {createRecipeMutation.isError && (
        <p
          className='create-recipe__message create-recipe__message--error'
          role='alert'
        >
          Error creating recipe. Please try again.
        </p>
      )}
    </form>
  )
}
