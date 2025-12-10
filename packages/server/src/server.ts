// src/server.ts
import express, { type Request, type Response } from 'express'

const app = express()
const port = 3000

// Middleware to parse JSON
app.use(express.json())

// Simple GET route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, this is my server !')
})

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
