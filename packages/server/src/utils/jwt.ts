import jwt from 'jsonwebtoken'
import ENV from '../config/env.config'

export const signToken = (payload: object) => {
  return jwt.sign(payload, ENV.BETTER_AUTH_SECRET as string, {
    expiresIn: '7d'
  })
}

export const verifyToken = (token: string) => {
  return jwt.verify(token, ENV.BETTER_AUTH_SECRET as string)
}
