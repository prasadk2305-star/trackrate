import pool from '../config/db.js';

const Rating = {
  
  async addOrUpdate(ratingData) {
    const { user_id, store_id, rating } = ratingData;

     
    const [existing] = await pool.execute(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [user_id, store_id]
    );

    if (existing.length > 0) {
       
      const [result] = await pool.execute(
        'UPDATE ratings SET rating = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND store_id = ?',
        [rating, user_id, store_id]
      );
      return { id: existing[0].id, ...ratingData, updated: true };
    } else {
       
      const [result] = await pool.execute(
        'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
        [user_id, store_id, rating]
      );
      return { id: result.insertId, ...ratingData, updated: false };
    }
  },

  
  async getByStore(storeId, limit = 50) {
    const [rows] = await pool.execute(
      `SELECT r.*, u.name as user_name 
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             WHERE r.store_id = ?
             ORDER BY r.created_at DESC
             LIMIT ?`,
      [storeId, limit]
    );
    return rows;
  },

   
  async getByUser(userId) {
    const [rows] = await pool.execute(
      `SELECT r.*, s.name as store_name, s.address as store_address
             FROM ratings r
             JOIN stores s ON r.store_id = s.id
             WHERE r.user_id = ?
             ORDER BY r.updated_at DESC`,
      [userId]
    );
    return rows;
  },

   
  async getForOwner(ownerId) {
    const [rows] = await pool.execute(
      `SELECT r.*, 
             u.name as user_name,
             s.name as store_name,
             s.owner_id
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             JOIN stores s ON r.store_id = s.id
             WHERE s.owner_id = ?
             ORDER BY r.created_at DESC`,
      [ownerId]
    );
    return rows;
  },

   
  async getAll() {
    const [rows] = await pool.execute(
      `SELECT r.*, 
             u.name as user_name,
             s.name as store_name
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             JOIN stores s ON r.store_id = s.id
             ORDER BY r.created_at DESC`
    );
    return rows;
  },

   
  async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM ratings WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

  
  async getStoreStats(storeId) {
    const [rows] = await pool.execute(
      `SELECT 
                COUNT(*) as total_ratings,
                AVG(rating) as average_rating,
                MIN(rating) as min_rating,
                MAX(rating) as max_rating,
                COUNT(CASE WHEN rating = 5 THEN 1 END) as five_stars,
                COUNT(CASE WHEN rating = 4 THEN 1 END) as four_stars,
                COUNT(CASE WHEN rating = 3 THEN 1 END) as three_stars,
                COUNT(CASE WHEN rating = 2 THEN 1 END) as two_stars,
                COUNT(CASE WHEN rating = 1 THEN 1 END) as one_stars
             FROM ratings 
             WHERE store_id = ?`,
      [storeId]
    );

    const stats = rows[0];
    if (stats) {
      stats.average_rating = parseFloat(stats.average_rating) || 0;
      stats.total_ratings = parseInt(stats.total_ratings) || 0;
    }
    return stats;
  }
};

export default Rating;