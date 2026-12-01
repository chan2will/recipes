const configuredApiUrl = (import.meta.env.VITE_BACKEND_URL || '').replace(
  /\/+$/,
  '',
)
const API_BASE_URL = configuredApiUrl.endsWith('/api/v1')
  ? configuredApiUrl
  : `${configuredApiUrl}/api/v1`

export const getRecipes = async (queryParams = {}) => {
  const res = await fetch(
    `${API_BASE_URL}/recipes?${new URLSearchParams(queryParams)}`,
  )
  return await res.json()
}

export const createRecipe = async (recipe) => {
  const token = window.localStorage.getItem('token')
  const res = await fetch(`${API_BASE_URL}/recipes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(recipe),
  })
  const result = await res.json()
  if (!res.ok) {
    throw new Error(result.error || 'Failed to create recipe')
  }
  return result
}

export const likeRecipe = async (recipeId) => {
  const res = await fetch(`${API_BASE_URL}/recipes/${recipeId}/like`, {
    method: 'PATCH',
  })
  if (!res.ok) {
    throw new Error('Failed to like recipe')
  }
  return await res.json()
}
