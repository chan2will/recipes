import express from 'express'
import { Server } from 'socket.io'
import { recipeRoutes } from './routes/recipes.js'
import { userRoutes } from './routes/users.js'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()
const io = new Server({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})

app.use(cors())
app.use(bodyParser.json())

// Make io accessible to routes
app.set('io', io)

recipeRoutes(app)
userRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello World test!')
})
app.get('/api/v1/recipes', (req, res) => {
  res.json({ status: 'ok' })
})

// Socket.io connection handler
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`)

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`)
  })
})

export { app, io }
