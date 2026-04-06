
export const getAnggotaByUserId = async (connection, userId) => {
    const [rows] = await connection.execute(
        'SELECT id FROM anggota WHERE user_id = ?',
        [userId]
    );
    return rows[0];
};

export const getBookByIdForUpdate = async (connection, bookId) => {
    const [rows] = await connection.execute(
        'SELECT id, stok FROM books WHERE id = ? FOR UPDATE',
        [bookId]
    );
    return rows[0];
};

export const updateBookStock = async (connection, bookId, newStock) => {
    await connection.execute(
        'UPDATE books SET stok = ? WHERE id = ?',
        [newStock, bookId]
    );
};

export const createTransaction = async (connection, anggotaId, bookId, tglPinjam, tglKembali,status) => {
    const [result] = await connection.execute(
        'INSERT INTO transactions (anggota_id, book_id, tgl_pinjam, tgl_kembali, status) VALUES (?, ?, ?, ?, ?)',
        [anggotaId, bookId, tglPinjam, tglKembali, status]
    );
    return result.insertId;
};

export const getTransactionByIdForUpdate = async (connection, transactionId) => {
    const [rows] = await connection.execute(
        'SELECT * FROM transactions WHERE id = ? FOR UPDATE',
        [transactionId]
    );
    return rows[0];
};

export const updateTransactionStatus = async (connection, transactionId, status) => {
    await connection.execute(
        'UPDATE transactions SET status = ? WHERE id = ?',
        [status, transactionId]
    );
};

export const getAnggotaByNim = async (connection, nim) => {
    const [rows] = await connection.execute(
        'SELECT id,nama_lengkap FROM anggota WHERE nim = ?',
        [nim]
    );
    return rows[0];
};

export const approveTransaction = async (connection, transactionId, tglPinjam, tglKembali) => {
    await connection.execute(
        'UPDATE transactions SET status = "DIPINJAM", tgl_pinjam = ?, tgl_kembali = ? WHERE id = ?',
        [tglPinjam, tglKembali, transactionId]
    );
};

export const getAllTransactions = async (connection) => {
    const [rows] = await connection.execute(`
        SELECT 
            t.id AS transaction_id,
            a.nim,
            a.nama_lengkap,
            b.judul AS judul_buku,
            t.tgl_pinjam,
            t.tgl_kembali,
            t.status
        FROM transactions t
        JOIN anggota a ON t.anggota_id = a.id
        JOIN books b ON t.book_id = b.id
        ORDER BY t.id DESC
    `);
    return rows;
};