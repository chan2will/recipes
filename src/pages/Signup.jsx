import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { signup } from '../api/users.js'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export function Signup() {
  const { setToken } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signupMutation = useMutation({
    mutationFn: ({ username, email, password }) =>
      signup({ username, email, password }),
    onSuccess: ({ token }) => {
      setToken(token)
      window.localStorage.setItem('token', token)
      navigate('/')
    },
    onError: (error) => {
      console.error('Failed to sign up:', error)
      alert(error.message)
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    signupMutation.mutate({ username, email, password })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Link to='/'>Main Page</Link>
      <br />
      <div>
        <label htmlFor='signup-username'>
          Username:
          <input
            id='signup-username'
            type='text'
            name='username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor='signup-email'>
          Email:
          <input
            id='signup-email'
            type='email'
            name='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>
      <br />
      <div>
        <label htmlFor='signup-password'>
          Password:
          <input
            id='signup-password'
            type='password'
            name='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>
      <br />
      <div>
        <button
          type='submit'
          disabled={
            !username || !email || !password || signupMutation.isPending
          }
        >
          {signupMutation.isPending ? 'Signing Up...' : 'Sign Up'}
        </button>
      </div>
    </form>
  )
}
