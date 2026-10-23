import { Link } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import { useAuth } from '../contexts/AuthContext.jsx'

export function Header() {
  const { token, setToken } = useAuth()

  if (token) {
    const { userId } = jwtDecode(token)

    return (
      <div>
        Logged in as <b>{userId}</b>
        <br />
        <button
          onClick={() => {
            window.localStorage.removeItem('token')
            setToken(null)
          }}
        >
          Logout
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1>Welcome to my Blog</h1>

      <Link to='/signup'>Sign up</Link>
    </div>
  )
}
