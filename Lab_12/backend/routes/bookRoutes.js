const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

// CREATE - Add Book
router.post("/", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ message: "Book Added Successfully", book });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// READ - Get All Books (supports ?search=)
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const filter = search
      ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { author: { $regex: search, $options: "i" } },
          { isbn: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
        ],
      }
      : {};
    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ - Get Book By ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE - Update Book
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE - Delete Book
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Book Deleted Successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
