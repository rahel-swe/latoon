import cors from 'cors';
import express from 'express';
import { toNodeHandler } from 'better-auth/node';

import { ensureShareIndexes } from './src/models/share-model';
import errorMiddleware from './src/middleware/error-middleware';
import apiRouter from './src/routes';
import { auth } from './src/utils/auth';
import { requestContextMiddleware } from './src/middleware/request-context-middleware';

await ensureShareIndexes();

const app = express();

const allowedOrigins = ['http://localhost:3000', Bun.env.CLIENT_URL].filter(
   Boolean
);

app.use(
   cors({
      origin: allowedOrigins,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
   })
);

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

app.get('/health', (_, res) => {
   res.status(200).json({
      success: true,
      status: 'ok',
   });
});

app.use(requestContextMiddleware);

app.use('/api', apiRouter);

app.use(errorMiddleware);

const PORT = Bun.env.PORT || 3500;

app.listen(PORT, '0.0.0.0', () => {
   console.log(`Server running on port ${PORT}`);
});
