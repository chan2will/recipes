export const getRecipes = async (queryParams = {}) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/recipes?${new URLSearchParams(
      queryParams,
    )}`,
  )
  return await res.json()
}

export const createRecipe = async (recipe) => {
  const token = window.localStorage.getItem('token')
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/recipes`, {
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
