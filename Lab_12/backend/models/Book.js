const mongoose = require("mongoose");

// Create Schema
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  isbn: String,
  category: String,
  quantity: Number,
});

// Create Model
module.exports = mongoose.model("Book", bookSchema);
