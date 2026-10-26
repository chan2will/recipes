import { Link } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import { User } from './User.jsx'
import { useAuth } from '../contexts/useAuth.js'

export function Header() {
  const { token, setToken } = useAuth()

  if (token) {
    const { userId } = jwtDecode(token)

    return (
      <div>
        Logged in as <User id={userId} />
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
      <h1>Recipe Mania</h1>
      <Link to='/login'>Login</Link> | <Link to='/signup'>Sign up</Link>
    </div>
  )
}
