export const getPosts = async (queryParams = {}) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/posts?${new URLSearchParams(
      queryParams,
    )}`,
  )
  return await res.json()
}

export const createPost = async (post) => {
  const token = window.localStorage.getItem('token')
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(post),
  })
  const result = await res.json()
  if (!res.ok) {
    throw new Error(result.error || 'Failed to create post')
  }
  return result
}
