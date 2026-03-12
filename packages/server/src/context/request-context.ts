import { AsyncLocalStorage } from "node:async_hooks";
import { AppError } from "../errors/app-error";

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
    throw new AppError("Request context not available", 400);
  }
  return ctx;
}
