import { io } from 'socket.io-client'

const socketUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

let socket = null

export const initSocket = () => {
  if (socket) {
    return socket
  }

  socket = io(socketUrl, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  })

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id)
  })

  socket.on('disconnect', () => {
    console.log('Socket disconnected')
  })

  socket.on('error', (error) => {
    console.error('Socket error:', error)
  })

  return socket
}

export const getSocket = () => {
  return socket
}

export const onRecipeCreated = (callback) => {
  if (!socket) {
    socket = initSocket()
  }
  socket.on('recipe:created', callback)
}

export const offRecipeCreated = (callback) => {
  if (socket) {
    socket.off('recipe:created', callback)
  }
}

export const closeSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}
