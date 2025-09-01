
// task10_async.js

const express = require("express");
const public_users = express.Router();

async function getBookListAsync(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data from " + url);
  }
  return await response.json();
}

// Task 10: Get all books using an async callback function
public_users.get('/async', async function (req, res) {
  try {
    const bookList = await getBookListAsync('http://localhost:5000/');
    res.json(bookList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error retrieving book list" });
  }
});

module.exports = public_users;
