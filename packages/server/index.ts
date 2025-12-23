import cors from 'cors'
import express, { type Request, type Response } from 'express'
import errorMiddleware from './src/middleware/error-middleware'
import arcjetMiddleware from './src/middleware/arcjet-middleware'
import { toNodeHandler } from 'better-auth/node'
import { auth } from './src/utils/auth'
import postsRouter from './src/routes/posts-route'
import userRouter from './src/routes/users-route'
import lostFoundRouter from './src/routes/lost-found-route'
import directoryRouter from './src/routes/directory-route'

const app = express()

app.use(
  cors({
    origin: Bun.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  })
)
app.all('/api/auth/*splat', toNodeHandler(auth))

<<<<<<< HEAD
app.use(express.json());

if (Bun.env.NODE_ENV !== 'development') app.use(arcjetMiddleware);

app.get('/', (req: Request, res: Response) => {
  res.send({ message: 'Hello, From Latoon Server!' });
});
=======
app.use(express.json())
app.use(arcjetMiddleware)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello, this is my server !')
})
app.use('/api/posts', postsRouter)
app.use('/api/users', userRouter)
app.use('/api/lostFound', lostFoundRouter)
app.use('/api/directories', directoryRouter)
>>>>>>> 8bb1992fca2253f11eda0d849a1d5b76ac21229d

app.use(errorMiddleware)

<<<<<<< HEAD
app.listen(Bun.env.PORT, '0.0.0.0', async () => {
  console.log(`Server is running on http://localhost:${Bun.env.PORT}`);
});
=======
app.listen(Bun.env.PORT | 3000, async () => {
  console.log(`Server is running on http://localhost:${Bun.env.PORT}`)
})
>>>>>>> 8bb1992fca2253f11eda0d849a1d5b76ac21229d
