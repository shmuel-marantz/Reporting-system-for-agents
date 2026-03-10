import express from 'express'
import { connectUser } from '../controllers/controller.js'

export const router = express.Router()

router.route('/auth/login')
    .post(connectUser)


