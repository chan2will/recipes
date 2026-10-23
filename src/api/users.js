export const signup = async ({ username, email, password }) => {
  const response = await fetch(`/api/v1/user/signup`, {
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
  const response = await fetch(`/api/v1/user/login`, {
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
