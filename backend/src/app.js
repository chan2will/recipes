import express from 'express'
import { postRoutes } from './routes/posts.js'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()
app.use(bodyParser.json())
postRoutes(app)

app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/api/v1/posts', (req, res) => {
  res.json({ status: 'ok' })
})

export { app }
