import express from 'express';
import {
    addBook,
    getBooks,
    getBookById,
    editBookById,
    deleteBookById
} from './controller.js';

const router = express.Router();

router.post('/books', addBook);
router.get('/books', getBooks);
router.get('/books/:bookId', getBookById);
router.put('/books/:bookId', editBookById);
router.delete('/books/:bookId', deleteBookById);

export default router;