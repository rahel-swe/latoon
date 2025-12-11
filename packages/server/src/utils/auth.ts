import { betterAuth } from 'better-auth'

export const auth = betterAuth({
  socialProviders: {
    google: {
      clientId: process.env.CLIENT_ID as string,
      clientSecret: process.env.CLIENT_SECRET as string,
      accessType: 'offline',
      prompt: 'select_account consent'
    }
  }
})
