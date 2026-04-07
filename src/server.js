import express from 'express'
import http from 'http'
import cors from 'cors'
import { setupSystemSocket } from './sockets/systemSocket.js'
import { WebSocketServer } from 'ws'
import { commandRoutes } from './routes/commandRoutes.js'
import { errorHandler } from './middleware/errorMiddleware.js'

const app = express()
const server = http.createServer(app)
const PORT = process.env.PORT || 8000

app.use(cors())
app.use(express.json())

const wss = new WebSocketServer({ server })

app.get('/api/status', (_, res) => {
    res.json({ status: 'Server is running' })
})
app.use('/api/command', commandRoutes.router)
setupSystemSocket(wss)
app.use(errorHandler)

const isHost = process.argv.includes('--host')

const HOST = isHost ? '0.0.0.0' : '127.0.0.1'
server.listen(PORT, HOST, () => {
    console.log(`Server berjalan di port ${PORT} pada mode ${isHost ? 'Network' : 'Localhost'}`)
})