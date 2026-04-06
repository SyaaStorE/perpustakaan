
import pool from '../config/main.js';
import * as repo from '../repositories/transactionRepository.js';

 const prosesPinjamByAdmin = async (nim, bookId,tglKembaliInput) => {
    const connection = await pool.getConnection();
    
    try {
        await connection.beginTransaction(); 

        const anggota = await repo.getAnggotaByNim(connection, nim);
        if (!anggota) {
            throw new Error(`Mahasiswa dengan NIM ${nim} tidak terdaftar di sistem.`);
        }

        const book = await repo.getBookByIdForUpdate(connection, bookId);
        if (!book) throw new Error('Buku tidak ditemukan.');
        if (book.stok <= 0) throw new Error('Stok buku sedang habis.');

        const tglPinjam = new Date();
        const tglKembali = new Date(tglKembaliInput);
       if(tglKembali <= tglPinjam){
        throw new Error('Tanggal kembali harus lebih dari tanggal pinjam.');
       }
        
        await repo.updateBookStock(connection, book.id, book.stok - 1);
        const transactionId = await repo.createTransaction(connection, anggota.id, book.id, tglPinjam, tglKembali,'DIPINJAM');

        await connection.commit(); 
        return {
             transaction_id: transactionId,
             book_id: book.id,
             dipinjam_oleh_nim: nim,
             tgl_pinjam: tglPinjam,
             tgl_kembali: tglKembali,
             status: 'DIPINJAM',
             pesan: `Buku berhasil dipinjamkan kepada ${anggota.nama_lengkap} (NIM: ${nim}).`
        };

    } catch (error) {
        await connection.rollback(); 
        throw error;
    } finally {
        connection.release(); 
    }
};

 const prosesKembaliByAdmin = async (transactionId) => {
    const connection = await pool.getConnection();
    
    try {
        await connection.beginTransaction();

        const transaksi = await repo.getTransactionByIdForUpdate(connection, transactionId);
        if (!transaksi) throw new Error('Data transaksi tidak ditemukan.');
        
        if (transaksi.status === 'DIKEMBALIKAN') {
            throw new Error('Buku pada transaksi ini sudah dikembalikan sebelumnya.');
        }

        const book = await repo.getBookByIdForUpdate(connection, transaksi.book_id);
        await repo.updateBookStock(connection, book.id, book.stok + 1);

        await repo.updateTransactionStatus(connection, transaksi.id, 'DIKEMBALIKAN');

        const hariIni = new Date();
        const batasKembali = new Date(transaksi.tgl_kembali);
        let denda = 0;
        let pesanDenda = "Pengembalian berhasil (Tepat waktu).";
        
        if (hariIni > batasKembali) {
            const selisihWaktu = hariIni.getTime() - batasKembali.getTime();
            const telatHari = Math.ceil(selisihWaktu / (1000 * 3600 * 24));
            denda = telatHari * 1000;
            pesanDenda = `Mahasiswa terlambat mengembalikan buku selama ${telatHari} hari. Tagih denda: Rp ${denda}`;
        }

        await connection.commit();
        return { transaction_id: transaksi.id, status: 'DIKEMBALIKAN', catatan_admin: pesanDenda };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

 const prosesPinjam = async (userId, bookId) => {
    const connection = await pool.getConnection();
    
    try {
        await connection.beginTransaction(); 

        const anggota = await repo.getAnggotaByUserId(connection, userId);
        if (!anggota) {
            throw new Error('Profil anggota tidak ditemukan. Harap lengkapi profil terlebih dahulu.');
        }

       
        const book = await repo.getBookByIdForUpdate(connection, bookId);
        if (!book) throw new Error('Buku tidak ditemukan.');
        if (book.stok <= 0) throw new Error('Stok buku sedang habis.');

        const tglPinjam = new Date();
        const batasAmbil = new Date();
        batasAmbil.setDate(tglPinjam.getDate() + 1);


        await repo.updateBookStock(connection, book.id, book.stok - 1);

        const transactionId = await repo.createTransaction(connection, anggota.id, book.id, tglPinjam, batasAmbil, 'BOOKING');

        await connection.commit(); 
        return { 
            transaction_id: transactionId,
            status: 'BOOKING',
            pesan:'Buku berhasil di-booking. Harap ambil ke perpustakaan sebelum besok.' 
        };

    } catch (error) {
        await connection.rollback(); 
        throw error;
    } finally {
        connection.release(); 
    }
};

const prosesKembali = async (transactionId) => {
    const connection = await pool.getConnection();
    
    try {
        await connection.beginTransaction();

        const trx = await repo.getTransactionByIdForUpdate(connection, transactionId);
        if (!trx) throw new Error("Transaksi tidak ditemukan");
        if (trx.status === 'DIKEMBALIKAN') throw new Error("Buku ini sudah dikembalikan sebelumnya");

        const tglKembaliSeharusnya = new Date(trx.tgl_kembali);
        const tglHariIni = new Date(); 
        
        tglKembaliSeharusnya.setHours(0, 0, 0, 0);
        tglHariIni.setHours(0, 0, 0, 0);

        let catatanAdmin = "Pengembalian berhasil (Tepat waktu).";

        if (tglHariIni > tglKembaliSeharusnya) {
            const selisihWaktu = Math.abs(tglHariIni - tglKembaliSeharusnya);
            const selisihHari = Math.ceil(selisihWaktu / (1000 * 60 * 60 * 24));
            
            const totalDenda = selisihHari * 2000; 
            catatanAdmin = `Terlambat ${selisihHari} hari. Tagih denda: Rp ${totalDenda}`;
        }

        await repo.updateTransactionStatus(connection, transactionId, 'DIKEMBALIKAN');

        const book = await repo.getBookByIdForUpdate(connection, trx.book_id);
        await repo.updateBookStock(connection, trx.book_id, book.stok + 1);

        await connection.commit();
        
        return {
            transaction_id: transactionId,
            status: "DIKEMBALIKAN",
            catatan_admin: catatanAdmin
        };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};


 const approvePinjamByAdmin = async (transactionId, tglKembaliInput) => {
    const connection = await pool.getConnection();

    try{
        await connection.beginTransaction();

        const transaksi = await repo.getTransactionByIdForUpdate(connection, transactionId);
        if (!transaksi) throw new Error('Data transaksi tidak ditemukan.');

        if (transaksi.status !== 'BOOKING') throw new Error('Transaksi ini tidak dalam status BOOKING.');

        const tglPinjam = new Date();
        const tglKembali = new Date(tglKembaliInput);

        if (tglKembali <= tglPinjam) {
            throw new Error('Tanggal kembali harus lebih dari tanggal pinjam.');
        }

        await repo.approveTransaction(connection, transactionId, tglPinjam, tglKembali);

        await connection.commit();
        return { 
            transaction_id: transactionId, 
            status: 'DIPINJAM', 
            tgl_pinjam: tglPinjam, 
            tgl_kembali: tglKembali };
    }catch(err){
        await connection.rollback();
        throw err;
    }finally{
        connection.release();
    }
};

 const getAllTransactions = async () => {
    const connection = await pool.getConnection();
    try {
        const transactions = await repo.getAllTransactions(connection);
        return transactions;
    } catch (error) {
        throw error;
    } finally {
        connection.release();
    }
};


export default {
    prosesPinjamByAdmin,
    prosesKembaliByAdmin,
    prosesPinjam,
    prosesKembali,
    approvePinjamByAdmin,
    getAllTransactions
};