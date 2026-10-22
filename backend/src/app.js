import express from 'express'
import { postRoutes } from './routes/posts.js'
import { userRoutes } from './routes/users.js'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(bodyParser.json())
postRoutes(app)
userRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello World test!')
})
app.get('/api/v1/posts', (req, res) => {
  res.json({ status: 'ok' })
})

export { app }
