import { AsyncLocalStorage } from 'node:async_hooks';
import { BadRequestError } from '../errors/bad-request-error';

export interface RequestContext {
   requestId: string;
   user?: {
      id: string;
      role: string;
   };
}

export const asyncLocalStorage = new AsyncLocalStorage<RequestContext>();

export function getRequestContext() {
   const ctx = asyncLocalStorage.getStore();

   if (!ctx) {
      throw new BadRequestError('Request context not available');
   }
   return ctx;
}
