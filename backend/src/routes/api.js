import express from 'express';
import authController from '../controllers/authController.js';

import * as anggotaController from '../controllers/anggotaController.js';
import {verifyToken,verifyAdmin} from '../middlewares/authMiddleware.js';
import transactionController from '../controllers/transactionController.js';
import bookController from '../controllers/bookController.js';
const router = express.Router();


// Route untuk login
router.post('/auth/login', authController.loginUser);

// Route Transactions
router.post('/transactions/pinjam', verifyToken, transactionController.pinjamBuku);

// Route admin transactions
router.post('/admin/transactions/pinjam', verifyToken, verifyAdmin, transactionController.adminPinjamBuku);
router.post('/admin/transactions/kembali', verifyToken, verifyAdmin, transactionController.adminKembaliBuku);
router.patch('/admin/transactions/approve', verifyToken, verifyAdmin, transactionController.adminApproveBooking);
router.get('/admin/transactions', verifyToken, verifyAdmin, transactionController.getAllTransactions);

// Route Books
router.get('/books', verifyToken, bookController.getAllBooks);
router.get('/books/search', verifyToken, bookController.searchBooks);
router.get('/books/:id', verifyToken, bookController.getBookById);
router.post('/books', verifyToken,verifyAdmin, bookController.createBook);
router.patch('/books/:id', verifyToken,verifyAdmin, bookController.updateBook);
router.delete('/books/:id', verifyToken,verifyAdmin, bookController.deleteBook);

// Route Anggota
router.get('/anggota', verifyToken,verifyAdmin, anggotaController.getAllAnggota);
router.get('/anggota/search', verifyToken,verifyAdmin, anggotaController.searchAnggota);
router.post('/anggota', verifyToken,verifyAdmin, anggotaController.createAnggota);
router.get('/anggota/:id', verifyToken,verifyAdmin, anggotaController.getAnggotaById);
router.patch('/anggota/:id', verifyToken,verifyAdmin, anggotaController.updateAnggota);
router.delete('/anggota/:id', verifyToken,verifyAdmin, anggotaController.deleteAnggota);

export default router;