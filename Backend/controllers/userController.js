import User from '../models/User.js';
import pool from '../config/db.js';


const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => {
  const re = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
  return re.test(password);
};

const validateName = (name) => {
  return name.length >= 20 && name.length <= 60;
};

const validateAddress = (address) => {
  return address.length <= 400;
};


// @route   GET /api/admin/users
export const getAllUsers = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, address, role, created_at FROM users ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      count: rows.length,
      users: rows
    });

  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching users'
    });
  }
};

// @route   POST /api/admin/users
export const createUser = async (req, res) => {
  try {
    const { name, email, address = '', password, role = 'user' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

     
    if (!validateName(name)) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 20 and 60 characters'
      });
    }

     
    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

     
    if (!validatePassword(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be 8-16 characters with at least one uppercase letter and one special character (!@#$%^&*)'
      });
    }

     
    if (address && !validateAddress(address)) {
      return res.status(400).json({
        success: false,
        message: 'Address must not exceed 400 characters'
      });
    }

     
    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    
    const user = await User.create({
      name,
      email,
      address,
      password,
      role
    });

    res.status(201).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,  
        role: user.role
      }
    });

  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating user'
    });
  }
};


// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

     
    if (userId == req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own account'
      });
    }

    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ?',
      [userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting user'
    });
  }
};


// @route   GET /api/admin/stats
export const getDashboardStats = async (req, res) => {
  try {
     
    const [usersResult] = await pool.execute('SELECT COUNT(*) as count FROM users');

    
    const [storesResult] = await pool.execute('SELECT COUNT(*) as count FROM stores');

    
    const [ratingsResult] = await pool.execute('SELECT COUNT(*) as count FROM ratings');

     
    const [recentUsers] = await pool.execute(
      'SELECT id, name, email, role, address, created_at FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) ORDER BY created_at DESC LIMIT 5'
    );

     
    const [recentRatings] = await pool.execute(
      `SELECT r.*, u.name as user_name, s.name as store_name 
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             JOIN stores s ON r.store_id = s.id
             ORDER BY r.created_at DESC LIMIT 10`
    );

    res.json({
      success: true,
      stats: {
        total_users: usersResult[0].count,
        total_stores: storesResult[0].count,
        total_ratings: ratingsResult[0].count
      },
      recent_users: recentUsers,
      recent_ratings: recentRatings
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching dashboard stats'
    });
  }
};