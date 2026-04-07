import express from 'express'
import { handleCommand } from '../controllers/commandController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/action', requireAuth, handleCommand)

export const commandRoutes = {
    router
}