import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/books';

/**
 * Retrieve all books.
 * @returns {Promise<Array>} List of books.
 */
export const getAllBooks = async () => {
  const response = await axios.get(`${API_BASE_URL}`);
  return response.data;
};

/**
 * Retrieve books by ISBN.
 * @param {string} isbn - ISBN of the book.
 * @returns {Promise<Array>} List of matching books.
 */
export const getBooksByISBN = async (isbn) => {
  const response = await axios.get(`${API_BASE_URL}?isbn=${encodeURIComponent(isbn)}`);
  return response.data;
};

/**
 * Retrieve books by author.
 * @param {string} author - Author name.
 * @returns {Promise<Array>} List of matching books.
 */
export const getBooksByAuthor = async (author) => {
  const response = await axios.get(`${API_BASE_URL}?author=${encodeURIComponent(author)}`);
  return response.data;
};

/**
 * Retrieve books by title.
 * @param {string} title - Book title.
 * @returns {Promise<Array>} List of matching books.
 */
export const getBooksByTitle = async (title) => {
  const response = await axios.get(`${API_BASE_URL}?title=${encodeURIComponent(title)}`);
  return response.data;
};