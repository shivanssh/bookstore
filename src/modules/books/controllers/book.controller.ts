import { RequestHandler } from 'express';

import { CreateBook, Pagination } from '#/modules/books/helper/book.types.js';
import { createBookService } from '#/modules/books/services/book.service.js';

type BookService = ReturnType<typeof createBookService>;

export const createBookController = (bookService: BookService) => {
  const getAllBooks: RequestHandler = (req, res) => {
    const { q } = req.query;

    const page = Number(req.query?.page || 1);
    const limit = Number(req.query?.limit || 2);

    const pagination: Pagination = {
      page,
      limit,
    };

    const books = bookService.getAllBooks(q as string, pagination);

    res.status(200).json({
      success: true,
      data: books,
    });
  };

  const getBookById: RequestHandler<{ id: string }> = (req, res) => {
    const book = bookService.getBookById(req.params.id);

    return res.status(200).json({
      success: true,
      data: book,
    });
  };

  const createBook: RequestHandler = (req, res) => {
    const input = req.body as CreateBook;

    const book = bookService.createBook(input);

    return res.status(201).json({
      success: true,
      data: book,
    });
  };

  return {
    createBook,
    getAllBooks,
    getBookById,
  };
};
