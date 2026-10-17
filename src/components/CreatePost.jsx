import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createPost } from '../api/posts.js'

export function CreatePost() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [contents, setContents] = useState('')
  const createPostMutation = useMutation({
    mutationFn: () => createPost({ title, author, contents }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
    onError: (error) => {
      console.error('Error creating post:', error)
    },
  })
  const handleSubmit = (e) => {
    e.preventDefault()
    createPostMutation.mutate()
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
            createPostMutation.reset()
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
        value={createPostMutation.isPending ? 'Creating...' : 'Create Post'}
        disabled={!title}
      />
      {createPostMutation.isSuccess ? (
        <>
          {' '}
          <br /> Post Created!
        </>
      ) : null}
      {createPostMutation.isError ? (
        <>
          {' '}
          <br /> Error creating post. Please try again.
        </>
      ) : null}
    </form>
  )
}
