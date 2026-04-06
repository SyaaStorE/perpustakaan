import pool from '../config/main.js';

export const findAll = async () => {
    const [rows] = await pool.query(`
        SELECT a.*, u.username, u.role 
        FROM anggota a 
        JOIN users u ON a.user_id = u.id
    `);
    return rows;
};

export const findById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM anggota WHERE id = ?', [id]);
    return rows[0];
};

export const createUserAccount = async (connection, username,password,role) => {

     const [result] = await connection.execute(
            'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
            [username, password || null, role || null]
        );
    return result.insertId;
};

export const createAnggotaProfile = async (connection, userId, namaLengkap,nim,jurusan, noTelp) => {
    const [result] = await connection.execute(
        'INSERT INTO anggota (user_id, nama_lengkap, nim, jurusan, no_telp) VALUES (?, ?, ?, ?, ?)',
            [userId, 
            namaLengkap || null, 
            nim || null, 
            jurusan || null, 
            noTelp || null
    ]);
    return result.insertId;
};

export const update = async (id, data) => {
    const allowedFields = ['nama_lengkap', 'nim', 'jurusan', 'no_telp'];
    const fields = [];
    const values = [];

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            fields.push(`${field} = ?`);
            values.push(data[field]);
        }
    }

    if (fields.length === 0) return;

    values.push(id);
    await pool.query(
        `UPDATE anggota SET ${fields.join(', ')} WHERE id = ?`,
        values
    );
};

export const removeByUserId = async (userId) => {
    await pool.query('DELETE FROM users WHERE id = ?', [userId]);
};

export const searchAnggota = async (keyword) => {
    const [rows] = await pool.query(
        'SELECT id, nim, nama_lengkap, jurusan FROM anggota WHERE nama_lengkap LIKE ? OR nim LIKE ? LIMIT 10',
        [`%${keyword}%`, `%${keyword}%`]
    );
    return rows;
};