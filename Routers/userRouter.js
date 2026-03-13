import express from 'express'
import { userRegister, userLogin, profile } from '../Controllers/userControllers.js'
import { Authenticate } from '../middleware/Auth.js';

const router = express.Router();

router.post('/register', userRegister)
router.post('/login', userLogin)
router.get('/profile', Authenticate, profile)

export default router
    