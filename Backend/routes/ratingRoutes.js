import express from 'express';
import {
  addRating,
  getStoreRatings,
  getMyRatings,
  getOwnerRatings,
  deleteRating,
  getAllRatings,
  getUserRatingForStore,  
  getStoreRaters          
} from '../controllers/ratingController.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();


// @ api/ratings/....
router.get('/store/:storeId', getStoreRatings); 


router.post('/', verifyToken, addRating); 
router.get('/my-ratings', verifyToken, getMyRatings); 
router.get('/store/:storeId/user-rating', verifyToken, getUserRatingForStore); 


router.get('/owner', verifyToken, requireRole('owner'), getOwnerRatings); 
router.get('/owner/store-raters', verifyToken, requireRole('owner'), getStoreRaters); 

router.get('/', verifyToken, requireRole('admin'), getAllRatings); 
router.delete('/:id', verifyToken, requireRole('admin', 'user'), deleteRating); 

export default router;