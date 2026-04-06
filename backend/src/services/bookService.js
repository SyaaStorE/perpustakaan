import * as bookRepo from '../repositories/bookRepository.js';
const getAllBooks = async (page = 1, limit = 20) => {
        const offset = (page - 1) * limit;
        const totalData = await bookRepo.countAllBooks();

        const totalPages = Math.ceil(totalData / limit);

        const books = await bookRepo.getAllBooks(limit, offset);
        return { 
            data: books,
            meta: {
                page:page,
                limit:limit,
                totalData: totalData,
                totalPages: totalPages
            }
         };
};

const getBookById = async (id) => {
    const book = await bookRepo.findById(id);
    if (!book) throw new Error('Buku tidak ditemukan');
    return book;
};

 const createBook = async (data) => {
    return await bookRepo.create(data);
};

 const updateBook = async (id, data) => {
    await getBookById(id); 
    await bookRepo.update(id, data);
};

 const deleteBook = async (id) => {
    await getBookById(id); 
    await bookRepo.remove(id);
};

const searchBooks = async (keyword) => {
        if(!keyword) return [];
        return await bookRepo.searchBooks(keyword);
}

export default {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
    searchBooks
};