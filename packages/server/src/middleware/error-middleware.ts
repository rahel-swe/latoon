import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/app-error';

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
   if (res.headersSent) return next(err);

   let status = 500;
   let message = 'Internal server error';
   let details;

   if (err instanceof AppError) {
      status = err.statusCode;
      message = err.message;
      details = err.details;
   }

   // Mongoose errors
   if (err?.name === 'CastError') {
      status = 404;
      message = 'Resource not found';
   }

   if (err?.code === 11000) {
      status = 400;
      message = 'Duplicate field value';
      details = err.keyValue;
   }

   if (err?.name === 'ValidationError') {
      status = 400;
      message = 'Validation failed';
      details = Object.values(err.errors).map((e: any) => e.message);
   }

   const requestId = (req as any).requestId;

   console.error({
      message: err.message,
      stack: err.stack,
      url: req.originalUrl,
      method: req.method,
      requestId,
   });

   const response: any = {
      success: false,
      status,
      message,
   };

   if (details && status < 500) response.details = details;

   if (requestId) res.setHeader('X-Request-Id', requestId);

   res.status(status).json(response);
};

export default errorMiddleware;
