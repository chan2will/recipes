import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createRecipe } from '../api/recipes.js'

export function CreateRecipe() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [contents, setContents] = useState('')
  const createRecipeMutation = useMutation({
    mutationFn: () => createRecipe({ title, author, contents }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['recipes'] }),
    onError: (error) => {
      console.error('Error creating recipe:', error)
    },
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    createRecipeMutation.mutate()
  }
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor='create-title'>Title</label>
        <input
          type='text'
          id='create-title'
          name='create-title'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            createRecipeMutation.reset()
          }}
        />
      </div>
      <br />
      <div>
        <label htmlFor='create-author'>Author</label>
        <input
          type='text'
          id='create-author'
          name='create-author'
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>
      <br />
      <div>
        <label htmlFor='create-contents'>Contents</label>
        <textarea
          id='create-contents'
          name='create-contents'
          value={contents}
          onChange={(e) => setContents(e.target.value)}
        ></textarea>
      </div>
      <br />
      <input
        type='submit'
        value={createRecipeMutation.isPending ? 'Creating...' : 'Create Recipe'}
        disabled={!title}
      />
      {createRecipeMutation.isSuccess ? (
        <>
          {' '}
          <br /> Recipe Created!
        </>
      ) : null}
      {createRecipeMutation.isError ? (
        <>
          {' '}
          <br /> Error creating recipe. Please try again.
        </>
      ) : null}
    </form>
  )
}
