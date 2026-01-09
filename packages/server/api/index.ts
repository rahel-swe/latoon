import cors from 'cors';
import express, { type Request, type Response } from 'express';
import errorMiddleware from '../src/middleware/error-middleware';
import arcjetMiddleware from '../src/middleware/arcjet-middleware';
import { toNodeHandler } from 'better-auth/node';
import { auth } from '../src/utils/auth';
import postsRouter from '../src/routes/posts-route';
import userRouter from '../src/routes/users-route';
import directoryRouter from '../src/routes/directory-route';

const app = express();

app.use(
  cors({
    origin: Bun.env.CLIENT_URL || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

if (Bun.env.NODE_ENV !== 'development') app.use(arcjetMiddleware);

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello from Latoon Server!' });
});

app.use('/api/posts', postsRouter);
app.use('/api/users', userRouter);
app.use('/api/directories', directoryRouter);

app.use(errorMiddleware);

const PORT = Bun.env.PORT || 3000;

if (Bun.env.NODE_ENV !== 'production')
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

export default app;
