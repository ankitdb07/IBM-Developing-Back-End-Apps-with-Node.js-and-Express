
// task13_title.js

const express = require("express");
const public_users = express.Router();

async function getBookListAsync(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch data from " + url);
  }
  return await response.json();
}

// Task 13: Search by Title
public_users.get('/async/title/:title', async function (req, res) {
  try {
    const requestedTitle = req.params.title;
    const book = await getBookListAsync("http://localhost:5000/title/" + requestedTitle);
    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error retrieving book details" });
  }
});

module.exports = public_users;
