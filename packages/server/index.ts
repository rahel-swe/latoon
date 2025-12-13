// src/server.ts
import express, { type Request, type Response } from 'express'
import { connectDB } from './src/database/db'
import errorMiddleware from './src/middleware/error.middleware'
import arcjetMiddleware from './src/middleware/arcjet.middleware'

const app = express()
const port = 3000

// Connect to the database

// Middleware to parse JSON
app.use(express.json())
app.use(arcjetMiddleware as unknown as import('express').RequestHandler)

connectDB()
// Simple GET route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, this is my server !')
})
app.use(errorMiddleware)

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
