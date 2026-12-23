import { Router } from "express";
import {
  createBook,
  deleteBook,
  getBookById,
  getBooks,
  updateBook
} from "../controllers/bookController.js";

const router = Router();

router.route("/")
  .get(getBooks)
  .post(createBook);

router.route("/:id")
  .get(getBookById)
  .put(updateBook)
  .delete(deleteBook);

export default router;
