// src/server.ts
import express, {
  type Request,
  type Response,
  type RequestHandler
} from 'express'
import { connectDB } from './src/database/db'
import errorMiddleware from './src/middleware/error.middleware'
import arcjetMiddleware from './src/middleware/arcjet.middleware'
import authRouter from './src/routes/auth.route'
import userRouter from './src/routes/users.route'
import lostFoundRouter from './src/routes/lost&found.route'
import directoryRouter from './src/routes/directory.route'
import postsRouter from './src/routes/posts.route'
import verificationRouter from './src/routes/verification.route'
import profileRouter from './src/routes/profile.route'

const app = express()
const port = 3000

// Connect to the database

// Middleware to parse JSON
app.use(express.json())
if (typeof arcjetMiddleware === 'function') {
  app.use(arcjetMiddleware as unknown as RequestHandler)
} else if (
  arcjetMiddleware &&
  typeof (arcjetMiddleware as any).middleware === 'function'
) {
  app.use((arcjetMiddleware as any).middleware as RequestHandler)
} else {
  console.warn(
    'arcjetMiddleware is not a middleware function; skipping arcjet integration.'
  )
}

connectDB()

app.use('/api/auth', authRouter)
app.use('/api/users', userRouter)
app.use('/api/lostAndFound', lostFoundRouter)
app.use('/api/direction', directoryRouter)
app.use('/api/posts', postsRouter)
app.use('/api/verification', verificationRouter)
app.use('/api/profile', profileRouter)

// Simple GET route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, this is my server !')
})

app.use(errorMiddleware)

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
