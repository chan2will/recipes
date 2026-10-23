import 'dotenv/config'
import { expressjwt } from 'express-jwt'

const jwtSecret = process.env.JWT_SECRET

if (!jwtSecret) {
  throw new Error('JWT_SECRET must be set before starting the backend')
}

export const requireAuth = expressjwt({
  secret: jwtSecret,
  algorithms: ['HS256'],
  credentialsRequired: true,
})
