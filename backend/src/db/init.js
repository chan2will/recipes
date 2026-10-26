import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
export function initDatabase() {
  const DATABASE_URL =
    process.env.DATABASE_URL || 'mongodb://localhost:27017/recipes'
  mongoose.connection.on('open', () => {
    console.info('connected to db', DATABASE_URL)
  })
  const connection = mongoose.connect(DATABASE_URL)
  return connection
}
