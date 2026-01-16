import Rating from '../models/Rating.js';
import Store from '../models/Store.js';
import pool from '../config/db.js';

// @route   POST /api/ratings
export const addRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;

    
    if (!store_id || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Please provide store_id and rating'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    
    const store = await Store.findById(store_id);
    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

     
    if (req.user.role === 'owner' && store.owner_id === req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'You cannot rate your own store'
      });
    }

    const ratingData = {
      user_id: req.user.id,
      store_id,
      rating
    };

    const result = await Rating.addOrUpdate(ratingData);

    res.json({
      success: true,
      message: result.updated ? 'Rating updated successfully' : 'Rating added successfully',
      rating: result
    });

  } catch (error) {
    console.error('Add rating error:', error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'You have already rated this store'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error adding rating'
    });
  }
};


// @route   GET /api/ratings/store/:storeId
export const getStoreRatings = async (req, res) => {
  try {
    const storeId = req.params.storeId;
 
    const store = await Store.findById(storeId);
    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const ratings = await Rating.getByStore(storeId);
    const stats = await Rating.getStoreStats(storeId);

    res.json({
      success: true,
      count: ratings.length,
      store: {
        id: store.id,
        name: store.name,
        average_rating: store.average_rating,
        total_ratings: store.total_ratings
      },
      stats,
      ratings
    });

  } catch (error) {
    console.error('Get store ratings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching store ratings'
    });
  }
};


// @route   GET /api/ratings/store/:storeId/user-rating
export const getUserRatingForStore = async (req, res) => {
  try {
    const storeId = req.params.storeId;
    const userId = req.user.id;

    const [rows] = await pool.execute(
      'SELECT * FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, storeId]
    );

    if (rows.length === 0) {
      return res.json({
        success: true,
        hasRating: false,
        message: 'No rating submitted for this store'
      });
    }

    res.json({
      success: true,
      hasRating: true,
      rating: rows[0]
    });

  } catch (error) {
    console.error('Get user rating for store error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching user rating'
    });
  }
};


// @route   GET /api/ratings/my-ratings
export const getMyRatings = async (req, res) => {
  try {
    const ratings = await Rating.getByUser(req.user.id);

    res.json({
      success: true,
      count: ratings.length,
      ratings
    });

  } catch (error) {
    console.error('Get my ratings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching your ratings'
    });
  }
};

// @route   GET /api/ratings/owner
export const getOwnerRatings = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        success: false,
        message: 'Only store owners can access this endpoint'
      });
    }

    const ratings = await Rating.getForOwner(req.user.id);

    res.json({
      success: true,
      count: ratings.length,
      ratings
    });

  } catch (error) {
    console.error('Get owner ratings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching owner ratings'
    });
  }
};


// @route   GET /api/ratings/owner/store-raters
export const getStoreRaters = async (req, res) => {
  try {
    if (req.user.role !== 'owner') {
      return res.status(403).json({
        success: false,
        message: 'Only store owners can access this endpoint'
      });
    }

     
    const [stores] = await pool.execute(
      'SELECT id FROM stores WHERE owner_id = ? LIMIT 1',
      [req.user.id]
    );

    if (stores.length === 0) {
      return res.json({
        success: true,
        count: 0,
        message: 'You do not have a store yet',
        raters: []
      });
    }

    const storeId = stores[0].id;

   
    const [rows] = await pool.execute(
      `SELECT 
        r.id as rating_id,
        r.rating,
        r.created_at as rating_date,
        u.id as user_id,
        u.name as user_name,
        u.email as user_email,
        u.address as user_address
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
      ORDER BY r.created_at DESC`,
      [storeId]
    );

    res.json({
      success: true,
      count: rows.length,
      store_id: storeId,
      raters: rows
    });

  } catch (error) {
    console.error('Get store raters error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching store raters'
    });
  }
};


// @route   DELETE /api/ratings/:id
 export const deleteRating = async (req, res) => {
  try {
    const ratingId = req.params.id;

     
    if (req.user.role !== 'admin') {
      const ratings = await Rating.getByUser(req.user.id);
      const userRatingIds = ratings.map(r => r.id);

      if (!userRatingIds.includes(parseInt(ratingId))) {
        return res.status(403).json({
          success: false,
          message: 'You can only delete your own ratings'
        });
      }
    }

    const deleted = await Rating.delete(ratingId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Rating not found'
      });
    }

    res.json({
      success: true,
      message: 'Rating deleted successfully'
    });

  } catch (error) {
    console.error('Delete rating error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting rating'
    });
  }
};


// @route   GET /api/ratings
export const getAllRatings = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only admins can access all ratings'
      });
    }

    const ratings = await Rating.getAll();

    res.json({
      success: true,
      count: ratings.length,
      ratings
    });

  } catch (error) {
    console.error('Get all ratings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching all ratings'
    });
  }
};