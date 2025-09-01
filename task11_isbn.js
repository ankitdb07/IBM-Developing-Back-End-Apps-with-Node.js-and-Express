
// task11_isbn.js

const express = require("express");
const public_users = express.Router();

async function getBookListAsync(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data from " + url);
  }
  return await response.json();
}

// Task 11: Search by ISBN – Using Promises (async/await syntax)
public_users.get('/async/isbn/:isbn', async function (req, res) {
  try {
    const requestedIsbn = req.params.isbn;
    const book = await getBookListAsync("http://localhost:5000/isbn/" + requestedIsbn);
    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error retrieving book details" });
  }
});

module.exports = public_users;
