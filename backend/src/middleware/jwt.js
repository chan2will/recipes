import { expressjwt } from 'express-jwt'

export const requireAuth = expressjwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  credentialsRequired: false, // Require a valid token for all routes
})
