// routes/general.js
// Utility module that provides functions to retrieve books and their details
// using Axios. The functions support fetching all books or filtering by ISBN,
// author, or title. They are written with async/await for clarity and return
// promises that resolve to the data returned by the Express Book Review API.

const axios = require('axios');

// Base URL for the book‑related endpoints of the Express Book Review service.
// It can be overridden with the BOOK_SERVICE_URL environment variable.
const BASE_URL = process.env.BOOK_SERVICE_URL || 'http://localhost:3000/api/books';

/**
 * Retrieve **all** books.
 *
 * @returns {Promise<Array>} Resolves with an array of book objects.
 */
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}`);
    return response.data;
  } catch (err) {
    // Propagate a meaningful error for the caller
    throw new Error(`Failed to fetch all books: ${err.message}`);
  }
}

/**
 * Retrieve books that match a specific **ISBN**.
 *
 * @param {string} isbn - The ISBN to search for.
 * @returns {Promise<Array>} Resolves with an array containing the matching book(s).
 */
async function getBooksByISBN(isbn) {
  if (!isbn) {
    throw new Error('ISBN parameter is required');
  }
  try {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    return response.data;
  } catch (err) {
    throw new Error(`Failed to fetch books by ISBN (${isbn}): ${err.message}`);
  }
}

/**
 * Retrieve books written by a specific **author**.
 *
 * @param {string} author - The author name (case‑insensitive).
 * @returns {Promise<Array>} Resolves with an array of matching books.
 */
async function getBooksByAuthor(author) {
  if (!author) {
    throw new Error('Author parameter is required');
  }
  try {
    const encodedAuthor = encodeURIComponent(author);
    const response = await axios.get(`${BASE_URL}/author/${encodedAuthor}`);
    return response.data;
  } catch (err) {
    throw new Error(`Failed to fetch books by author (${author}): ${err.message}`);
  }
}

/**
 * Retrieve books that match a specific **title**.
 *
 * @param {string} title - The title to search for.
 * @returns {Promise<Array>} Resolves with an array of matching books.
 */
async function getBooksByTitle(title) {
  if (!title) {
    throw new Error('Title parameter is required');
  }
  try {
    const encodedTitle = encodeURIComponent(title);
    const response = await axios.get(`${BASE_URL}/title/${encodedTitle}`);
    return response.data;
  } catch (err) {
    throw new Error(`Failed to fetch books by title (${title}): ${err.message}`);
  }
}

// Export the functions so they can be used in route handlers or other modules.
module.exports = {
  getAllBooks,
  getBooksByISBN,
  getBooksByAuthor,
  getBooksByTitle,
};