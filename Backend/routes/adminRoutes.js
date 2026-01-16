import express from 'express';
import {
  getAllUsers,
  createUser,
  deleteUser,
  getDashboardStats
} from '../controllers/userController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();


// @api/admin
router.use(verifyToken);
router.use(requireRole('admin'));


router.get('/users', getAllUsers);
router.post('/users', createUser);
router.delete('/users/:id', deleteUser);


router.get('/stats', getDashboardStats);

export default router;