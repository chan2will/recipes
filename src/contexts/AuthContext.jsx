import { useState } from 'react'
import PropTypes from 'prop-types'
import { AuthContext } from './auth-context.js'

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(() => window.localStorage.getItem('token'))
  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  )
}
AuthContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
}
