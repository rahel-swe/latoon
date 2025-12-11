import type { ErrorRequestHandler } from 'express'
import ENV from '../config/env.config'

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  // If a response already started, defer to Express
  if (res.headersSent) return next(err)

  const original = err as any

  let status = 500
  let message = 'Server Error'
  let details: unknown = undefined

  // ------------------------------
  // Mongoose: CastError (invalid ObjectId)
  // ------------------------------
  if (original?.name === 'CastError') {
    status = 404
    message = 'Resource not found'
  }

  // ------------------------------
  // Mongoose: Duplicate Key
  // ------------------------------
  else if (original?.code === 11000) {
    status = 400
    message = 'Duplicate field value entered'
    details = { duplicate: original.keyValue ?? original }
  }

  // ------------------------------
  // Mongoose: Validation Error
  // ------------------------------
  else if (original?.name === 'ValidationError') {
    status = 400
    const messages = Object.values(original.errors ?? {})
      .map((e: any) => e?.message)
      .filter(Boolean)

    message = messages.length ? messages.join(', ') : 'Validation failed'
    details = original.errors
  }

  // ------------------------------
  // Custom error with status
  // ------------------------------
  else if (
    typeof original?.status === 'number' ||
    typeof original?.statusCode === 'number'
  ) {
    status = original.status ?? original.statusCode
    message = original.message ?? message
    details = original.details ?? details
  }

  // ------------------------------
  // Generic JS Error
  // ------------------------------
  else if (original instanceof Error && original.message) {
    message = original.message
  }

  // ------------------------------
  // Logging
  // ------------------------------
  console.error('Error:', {
    message: original?.message,
    name: original?.name,
    stack: original?.stack,
    code: original?.code,
    url: req.originalUrl,
    method: req.method,
    requestId: (req as any).requestId
  })

  // ------------------------------
  // Response Building
  // ------------------------------
  const requestId = (req as any).requestId

  const safeMessage = status >= 500 ? 'Internal server error' : message

  const payload: any = {
    success: false,
    error: {
      message: safeMessage,
      status,
      requestId
    }
  }

  // DEVELOPMENT → include full error details
  if (ENV.NODE_ENV !== 'production') {
    payload.error._rawMessage = message
    payload.error.stack = original?.stack
    if (details) payload.error.details = details
  }

  // PRODUCTION → only show details for client errors (4xx)
  else if (details && status < 500) {
    payload.error.details = details
  }

  // Set Request ID header
  if (requestId) res.setHeader('X-Request-Id', requestId)

  return res.status(status).json(payload)
}

export default errorMiddleware
