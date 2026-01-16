import express from 'express';
import {
    login,
    changePassword,
    getProfile,
    getAllUsers,
    register
} from '../controllers/authController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();


router.post('/login', login);
router.post('/register', register); 


router.get('/profile', verifyToken, getProfile);
router.post('/change-password', verifyToken, changePassword);


router.get('/users', verifyToken, requireRole('admin'), getAllUsers);

export default router;