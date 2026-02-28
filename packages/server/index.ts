import cors from 'cors';
import express, { type Request, type Response } from 'express';
import errorMiddleware from './src/middleware/error-middleware';
import arcjetMiddleware from './src/middleware/arcjet-middleware';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './src/utils/auth';
import postsRouter from './src/routes/post-route';

const app = express();

const allowedOrigins = ['http://localhost:3000', Bun.env.CLIENT_URL].filter(
  Boolean,
);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  }),
);

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

if (Bun.env.NODE_ENV !== 'development') app.use(arcjetMiddleware);

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello from Latoon Server!' });
});

app.use('/api/posts', postsRouter);

app.use(errorMiddleware);

const PORT = Bun.env.PORT || 3500;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
