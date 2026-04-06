
import { pinjamBukuValidation, kembaliBukuValidation, adminPinjamValidation, approveBookingValidation } from '../validations/transactionValidation.js';
import transactionService from '../services/transactionService.js';

const pinjamBuku = async (req, res, next) => {
    try {
        const { error, value } = pinjamBukuValidation.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errorMessages = error.details.map(err => err.message);
            return res.status(400).json({ status: false, errors: errorMessages });
        }

        const userId = req.user.id; 

        const transaksi = await transactionService.prosesPinjam(userId, value.book_id);

        res.status(201).json({ 
            status: true,
            message: 'Buku berhasil dipinjam',
            data: transaksi
        });
    } catch (err) {
        next(err);
    }
};


const adminPinjamBuku = async (req, res, next) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ status: false, message: 'Akses Ditolak. Hanya Admin yang bisa menggunakan fitur ini.' });
        }

        const { error, value } = adminPinjamValidation.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errorMessages = error.details.map(err => err.message);
            return res.status(400).json({ status: false, errors: errorMessages });
        }

        const transaksi = await transactionService.prosesPinjamByAdmin(value.nim, value.book_id, value.tgl_kembali);

        res.status(201).json({ 
            status: true,
            message: 'Transaksi peminjaman oleh Admin berhasil dicatat',
            data: transaksi
        });
    } catch (err) {
        next(err);
    }
};

const adminKembaliBuku = async (req, res, next) => {
    try {
        const { error, value } = kembaliBukuValidation.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errorMessages = error.details.map(err => err.message);
            return res.status(400).json({ status: false, errors: errorMessages });
        }

        const transaksi = await transactionService.prosesKembaliByAdmin(value.transaction_id);

        res.status(200).json({ 
            status: true,
            message: 'Buku berhasil diproses kembali oleh Admin',
            data: transaksi
        });
    } catch (err) {
        next(err);
    }
};

const adminApproveBooking = async (req, res, next) => {
    try {
       const { error, value } = approveBookingValidation.validate(req.body, { abortEarly: false });

       if(error){
        const errorMessages = error.details.map(err => err.message);
        return res.status(400).json({ status: false, errors: errorMessages });
       }

       const transaksi = await transactionService.approvePinjamByAdmin(value.transaction_id, value.tgl_kembali);

       res.status(200).json({
        status: true,
        message: 'Transaksi booking berhasil disetujui dan diproses menjadi peminjaman',
        data: transaksi
       });
    }catch(err){
        next(err);
    }
}

const getAllTransactions = async (req, res, next) => {
    try {
        const transactions = await transactionService.getAllTransactions();
        res.status(200).json({
            status: true,
            message: 'Daftar semua transaksi berhasil diambil',
            data: transactions
        });
    } catch (err) {
        next(err);
    }
};

export default {
    pinjamBuku,
    adminPinjamBuku,
    adminKembaliBuku,
    adminApproveBooking,
    getAllTransactions
};