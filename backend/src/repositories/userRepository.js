import pool from '../config/main.js';

const getUserByUsername = async (username) => {
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0]; 
};

export default {
    getUserByUsername
};