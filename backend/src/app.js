import express from 'express'
import { recipeRoutes } from './routes/recipes.js'
import { userRoutes } from './routes/users.js'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(bodyParser.json())
recipeRoutes(app)
userRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello World test!')
})
app.get('/api/v1/recipes', (req, res) => {
  res.json({ status: 'ok' })
})

export { app }
