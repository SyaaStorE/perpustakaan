import bookService from '../services/bookService.js';
import { bookValidation } from '../validations/bookValidation.js';

 const getAllBooks = async (req, res, next) => {
    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;

        const result = await bookService.getAllBooks(page, limit);
        res.status(200).json({
            status: true,
            message: 'Daftar buku berhasil diambil',
            data: result.data,
            meta: result.meta
        });
    } catch (err) {
         next(err); 
        
    }
};

 const getBookById = async (req, res, next) => {
    try {
        const book = await bookService.getBookById(req.params.id);
        res.status(200).json({ status: true, data: book });
    } catch (err) { next(err); }
};

 const createBook = async (req, res, next) => {
    try {
        const { error, value } = bookValidation.validate(req.body, { abortEarly: false });
        if (error) return res.status(400).json({ status: false, errors: error.details.map(e => e.message) });

        const newId = await bookService.createBook(value);
        res.status(201).json({ status: true, message: 'Buku berhasil ditambahkan', id: newId });
    } catch (err) { next(err); }
};

 const updateBook = async (req, res, next) => {
    try {

        await bookService.updateBook(req.params.id, req.body);
        res.status(200).json({ status: true, message: 'Buku berhasil diupdate' });
    } catch (err) { next(err); }
};

 const deleteBook = async (req, res, next) => {
    try {
        await bookService.deleteBook(req.params.id);
        res.status(200).json({ status: true, message: 'Buku berhasil dihapus' });
    } catch (err) { next(err); }
};

const searchBooks = async (req, res, next) => {
    try {
        const keyword = req.query.q;
        const books = await bookService.searchBooks(keyword);
        res.status(200).json({ status: true, data: books });
    } catch (err) { next(err); }
};

export default {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
    searchBooks,
};