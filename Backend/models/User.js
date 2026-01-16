import pool from '../config/db.js';
import bcrypt from 'bcryptjs';

const User = {
    
    async create(userData) {
        try {
            const { name, email, password, role = 'user', address = '' } = userData; 

            
            const hashedPassword = await bcrypt.hash(password, 10);

           
            const [result] = await pool.execute(
                'INSERT INTO users (name, email, password, role, address) VALUES (?, ?, ?, ?, ?)',
                [name, email, hashedPassword, role, address]
            );

            return {
                id: result.insertId,
                name,
                email,
                role,
                address
            };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                throw new Error('Email already exists');
            }
            throw error;
        }
    },

    
    async findByEmail(email) {
        try {
            const [rows] = await pool.execute(
                'SELECT id, name, email, password, role, address, created_at FROM users WHERE email = ?',
                [email]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    },

    
    async findById(id) {
        try {
            const [rows] = await pool.execute(
                'SELECT id, name, email, role, address FROM users WHERE id = ?',
                [id]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    },

    
    async updatePassword(userId, newPassword) {
        try {
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            const [result] = await pool.execute(
                'UPDATE users SET password = ? WHERE id = ?',
                [hashedPassword, userId]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    },

    
    async verifyPassword(plainPassword, hashedPassword) {
        try {
            return await bcrypt.compare(plainPassword, hashedPassword);
        } catch (error) {
            console.error('Password verification error:', error);
            return false;
        }
    },

    
    async getAllUsers() {
        try {
            const [rows] = await pool.execute(
                'SELECT id, name, email, role, address, created_at FROM users ORDER BY created_at DESC'
            );
            return rows;
        } catch (error) {
            throw error;
        }
    },

    
    async deleteUser(id) {
        try {
            const [result] = await pool.execute(
                'DELETE FROM users WHERE id = ?',
                [id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw error;
        }
    }
};

export default User;