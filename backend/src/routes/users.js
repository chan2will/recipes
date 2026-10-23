import { createUser, loginUser } from '../services/users.js'
export function userRoutes(app) {
  app.post('/api/v1/user/signup', async (req, res) => {
    try {
      const user = await createUser(req.body)
      const token = await loginUser(req.body)
      res.status(201).json({ username: user.username, token })
    } catch (error) {
      res.status(400).json({ error: 'failed to create the user' })
    }
  })
  app.post('/api/v1/user/login', async (req, res) => {
    try {
      const token = await loginUser(req.body)
      res.status(200).json({ token })
    } catch (error) {
      res.status(400).json({ error: 'failed to login the user' })
    }
  })
}
