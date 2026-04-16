import type { NextFunction, Request, Response } from 'express';
import { randomUUID } from 'node:crypto';
import { asyncLocalStorage } from '../context/request-context';

export function requestContextMiddleware(
   req: Request,
   res: Response,
   next: NextFunction
) {
   const context = { requestId: randomUUID() };

   asyncLocalStorage.run(context, () => {
      next();
   });
}
