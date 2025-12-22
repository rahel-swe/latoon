import cors from 'cors';
import express, { type Request, type Response } from 'express';
import errorMiddleware from './src/middleware/error-middleware';
import arcjetMiddleware from './src/middleware/arcjet-middleware';
import { toNodeHandler } from 'better-auth/node';
import { auth } from './src/utils/auth';

const app = express();

app.use(
  cors({
    origin: Bun.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

if (Bun.env.NODE_ENV !== 'development') app.use(arcjetMiddleware);

app.get('/', (req: Request, res: Response) => {
  res.send({ message: 'Hello, From Latoon Server!' });
});

app.use(errorMiddleware);

app.listen(Bun.env.PORT, '0.0.0.0', async () => {
  console.log(`Server is running on http://localhost:${Bun.env.PORT}`);
});
