const configuredApiUrl = (import.meta.env.VITE_BACKEND_URL || '').replace(
  /\/+$/,
  '',
)
const API_BASE_URL = configuredApiUrl.endsWith('/api/v1')
  ? configuredApiUrl
  : `${configuredApiUrl}/api/v1`

export const signup = async ({ username, email, password }) => {
  const response = await fetch(`${API_BASE_URL}/user/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password }),
  })
  if (!response.ok) {
    throw new Error(
      `Failed to sign up: ${response.status} ${response.statusText}`,
    )
  }
  return await response.json()
}

export const login = async ({ username, password }) => {
  const response = await fetch(`${API_BASE_URL}/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })
  if (!response.ok) {
    throw new Error(
      `Failed to log in: ${response.status} ${response.statusText}`,
    )
  }
  return await response.json()
}

export const getUserById = async (id) => {
  const res = await fetch(`${API_BASE_URL}/user/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  })

  return res.json()
}
