import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../db/models/user.js'

export async function createUser({ username, email, password }) {
  const hashedPassword = await bcrypt.hash(password, 10)
  const user = new User({ username, email, password: hashedPassword })
  return await user.save()
}

export async function loginUser({ username, password }) {
  const user = await User.findOne({ username })
  if (!user) {
    throw new Error('User not found')
  }
  const isPasswordValid = await bcrypt.compare(password, user.password)
  if (!isPasswordValid) {
    throw new Error('Invalid password')
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  })
  return token
}

export async function getUserById(userId) {
  try {
    const user = await User.findById(userId)
    if (!user) return { username: userId }
    return { username: user.username }
  } catch (err) {
    return { username: userId }
  }
}

export async function getUserByUsername(username) {
  return await User.findOne({ username })
}

export async function updateUserById(userId, { username, email, password }) {
  const updateData = {}
  if (username) updateData.username = username
  if (email) updateData.email = email
  if (password) {
    const hashedPassword = await bcrypt.hash(password, 10)
    updateData.password = hashedPassword
  }
  return await User.findOneAndUpdate(
    { _id: userId },
    { $set: updateData },
    { new: true },
  )
}

export async function deleteUserById(userId) {
  return await User.deleteOne({ _id: userId })
}
