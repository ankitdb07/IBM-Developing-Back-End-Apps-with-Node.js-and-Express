
// task12_author.js

const express = require("express");
const public_users = express.Router();

async function getBookListAsync(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data from " + url);
  }
  return await response.json();
}

// Task 12: Search by Author
public_users.get('/async/author/:author', async function (req, res) {
  try {
    const requestedAuthor = req.params.author;
    const book = await getBookListAsync("http://localhost:5000/author/" + requestedAuthor);
    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error retrieving book details" });
  }
});

module.exports = public_users;
