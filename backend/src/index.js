import { initDatabase } from './db/init.js'
import dotenv from 'dotenv'
dotenv.config()

import { app } from './app.js'
const PORT = process.env.PORT || 3001

await initDatabase()
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`)
})
