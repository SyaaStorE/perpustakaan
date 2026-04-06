import pool from '../config/main.js';
export const countAllBooks = async () => {
    const [rows] = await pool.query('SELECT COUNT(id) as total FROM books');
    return rows[0].total;
};

export const getAllBooks = async ( limit, offset) => {
    const [rows] = await pool.query(
        `SELECT b.id, b.judul, b.pengarang, b.stok, b.image_url, c.nama_kategori 
         FROM books b 
         JOIN categories c ON b.category_id = c.id 
         ORDER BY b.created_at DESC 
         LIMIT ? OFFSET ?`,
        [Number(limit), Number(offset)]
    );  
    return rows;
}

export const findById = async (id) => {
    const [rows] = await pool.query('SELECT b.id, b.judul, b.pengarang, b.stok, b.image_url, c.nama_kategori FROM books b JOIN categories c ON b.category_id = c.id WHERE b.id = ?', [id]);
    return rows[0];
};

export const create = async (data) => {
    const { judul, image_url, stok,pengarang,category_id } = data;
    const [result] = await pool.query(
        'INSERT INTO books (judul, image_url, stok,pengarang,category_id) VALUES (?, ?, ?, ?,?)',
        [judul, image_url, stok,pengarang,category_id]
    );
    return result.insertId;
};

export const update = async (id, data) => {
    const allowedFields = ['judul', 'image_url', 'stok', 'pengarang', 'category_id'];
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
        `UPDATE books SET ${fields.join(', ')} WHERE id = ?`,
        values
    );
};

export const remove = async (id) => {
    await pool.query('DELETE FROM books WHERE id = ?', [id]);
};

export const searchBooks = async (keyword) => {
    const [rows] = await pool.query(
        'SELECT id, judul, pengarang, stok FROM books WHERE judul LIKE ? LIMIT 10',
        [`%${keyword}%`]
    );
    return rows;
};