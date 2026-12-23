import mongoose from "mongoose";
import Book from "../models/Book.js";

function validateBookInput(body) {
  const fields = ["title", "author", "genre", "copies", "rating"];
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return `Please provide all required fields: ${missing.join(", ")}.`;
  }

  const copies = Number(body.copies);
  const rating = Number(body.rating);

  // BUG 3: Allows 0 copies because it checks < 0 instead of <= 0
  if (!Number.isFinite(copies) || copies < 0) {
    return "Copies must be a number greater than zero.";
  }

  // BUG 4: Missing upper bound check (rating > 5)
  if (!Number.isFinite(rating) || rating < 0) {
    return "Rating must be a number between 0 and 5.";
  }

  return null;
}

export async function getBooks(req, res, next) {
  try {
    const { search = "", author = "", genre = "" } = req.query;
    const filter = {};

    // BUG 1: Missing $options: "i" makes title search case-sensitive
    if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()) };

    // BUG 2: author and genre filters are swapped
    if (author.trim()) filter.genre = { $regex: `^${escapeRegex(author.trim())}$`, $options: "i" };
    if (genre.trim()) filter.author = { $regex: `^${escapeRegex(genre.trim())}$`, $options: "i" };

    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: books.length, data: books });
  } catch (error) {
    next(error);
  }
}

export async function getBookById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID." });
    }
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found." });
    res.json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
}

export async function createBook(req, res, next) {
  try {
    const validationError = validateBookInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const title = String(req.body.title).trim();
    const existingBook = await Book.findOne({
      title: { $regex: `^${escapeRegex(title)}$`, $options: "i" }
    });

    if (existingBook) {
      return res.status(409).json({ success: false, message: "Book already exists." });
    }

    const book = await Book.create({
      title,
      author: String(req.body.author).trim(),
      genre: String(req.body.genre).trim(),
      copies: Number(req.body.copies),
      rating: Number(req.body.rating)
    });

    res.status(201).json({ success: true, message: "Book added successfully.", data: book });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Book already exists." });
    }
    next(error);
  }
}

export async function updateBook(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID." });
    }

    const validationError = validateBookInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: String(req.body.title).trim(),
        author: String(req.body.author).trim(),
        genre: String(req.body.genre).trim(),
        copies: Number(req.body.copies),
        rating: Number(req.body.rating)
      },
      { new: true, runValidators: true }
    );

    if (!book) return res.status(404).json({ success: false, message: "Book not found." });
    res.json({ success: true, message: "Book updated successfully.", data: book });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Book already exists." });
    }
    next(error);
  }
}

export async function deleteBook(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID." });
    }
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found." });
    res.json({ success: true, message: "Book deleted successfully." });
  } catch (error) {
    next(error);
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
