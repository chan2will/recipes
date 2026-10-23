import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/users.js'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Link } from 'react-router-dom'

export function Login() {
  const { setToken } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const loginMutation = useMutation({
    mutationFn: (credentials) => login(credentials),
    onSuccess: (data) => {
      setToken(data.token)
      window.localStorage.setItem('token', data.token)
      navigate('/')
    },
    onError: (error) => {
      console.error('Failed to log in:', error)
      alert(error.message)
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    loginMutation.mutate({ username, password })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Link to='/'>Main Page</Link>
      <br />
      <div>
        <label htmlFor='login-username'>
          Username:
          <input
            id='login-username'
            type='text'
            name='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor='login-password'>
          Password:
          <input
            id='login-password'
            type='password'
            name='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>
      <br />
      <div>
        <input
          type='submit'
          value={loginMutation.isPending ? 'Logging In...' : 'Log In'}
          disabled={!username || !password || loginMutation.isPending}
        />
      </div>
      <br />
    </form>
  )
}
