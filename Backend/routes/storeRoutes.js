import express from 'express';
import {
  createStore,
  getStores,
  getStore,
  updateStore,
  deleteStore,
  getMyStores,
  checkOwnerHasStore
} from '../controllers/storeController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();


router.get('/', getStores); 
router.get('/:id', getStore); 

router.post('/', verifyToken, requireRole('admin', 'owner'), createStore); 
router.put('/:id', verifyToken, requireRole('admin', 'owner'), updateStore); 
router.delete('/:id', verifyToken, requireRole('admin', 'owner'), deleteStore); 

router.get('/owner/my-stores', verifyToken, requireRole('owner'), getMyStores); 
router.get('/owner/has-store', verifyToken, requireRole('owner'), checkOwnerHasStore);

export default router;