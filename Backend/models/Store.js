import pool from '../config/db.js';

const Store = {
   
  async create(storeData) {
    const { name, address, email, owner_id, added_by } = storeData;

    
    const storeName = name || '';
    const storeAddress = address || '';
    const storeEmail = email || null;   
    const storeOwnerId = owner_id || null;
    const storeAddedBy = added_by || null;

    const [result] = await pool.execute(
      `INSERT INTO stores (name, address, email, owner_id, added_by) 
             VALUES (?, ?, ?, ?, ?)`,
      [storeName, storeAddress, storeEmail, storeOwnerId, storeAddedBy]
    );

    return {
      id: result.insertId,
      name: storeName,
      address: storeAddress,
      email: storeEmail,
      owner_id: storeOwnerId,
      added_by: storeAddedBy
    };
  },

   
  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT s.*, 
             u.name as owner_name,
             COUNT(r.id) as total_ratings,
             AVG(r.rating) as average_rating
             FROM stores s
             LEFT JOIN users u ON s.owner_id = u.id
             LEFT JOIN ratings r ON s.id = r.store_id
             WHERE s.id = ?
             GROUP BY s.id`,
      [id]
    );

    const store = rows[0];
    if (store) {
      store.average_rating = parseFloat(store.average_rating) || 0;
      store.total_ratings = parseInt(store.total_ratings) || 0;
    }
    return store || null;
  },

  
async findAll(filters = {}) {
  let query = `SELECT s.*, 
                  u.name as owner_name,
                  COUNT(r.id) as total_ratings,
                  AVG(r.rating) as average_rating
                  FROM stores s
                  LEFT JOIN users u ON s.owner_id = u.id
                  LEFT JOIN ratings r ON s.id = r.store_id`;

  const conditions = [];
  const params = [];

  
  if (filters.search) {
    conditions.push(`(s.name LIKE ? OR s.address LIKE ?)`);
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  if (filters.owner_id) {
    conditions.push(`s.owner_id = ?`);
    params.push(filters.owner_id);
  }

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(' AND ');
  }

  query += ` GROUP BY s.id ORDER BY s.created_at DESC`;

  const [rows] = await pool.execute(query, params);

   
  return rows.map(store => ({
    ...store,
    average_rating: parseFloat(store.average_rating) || 0,
    total_ratings: parseInt(store.total_ratings) || 0,
    owner_name: store.owner_name || 'No owner' 
  }));
},

   
  async update(id, storeData) {
    const { name, address, email, owner_id } = storeData;
    const fields = [];
    const params = [];

    if (name !== undefined) {
      fields.push('name = ?');
      params.push(name);
    }
    if (address !== undefined) {
      fields.push('address = ?');
      params.push(address);
    }
    if (email !== undefined) {
      fields.push('email = ?');
      params.push(email);
    }
    if (owner_id !== undefined) {
      fields.push('owner_id = ?');
      params.push(owner_id);
    }

    if (fields.length === 0) return false;

    params.push(id);
    const [result] = await pool.execute(
      `UPDATE stores SET ${fields.join(', ')} WHERE id = ?`,
      params
    );

    return result.affectedRows > 0;
  },

   
  async delete(id) {
    const [result] = await pool.execute(
      'DELETE FROM stores WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

  
  async getOwnerStores(ownerId) {
    const [rows] = await pool.execute(
      `SELECT s.*, 
             COUNT(r.id) as total_ratings,
             AVG(r.rating) as average_rating
             FROM stores s
             LEFT JOIN ratings r ON s.id = r.store_id
             WHERE s.owner_id = ?
             GROUP BY s.id
             ORDER BY s.created_at DESC`,
      [ownerId]
    );

    return rows.map(store => ({
      ...store,
      average_rating: parseFloat(store.average_rating) || 0,
      total_ratings: parseInt(store.total_ratings) || 0
    }));
  }
};

export default Store;