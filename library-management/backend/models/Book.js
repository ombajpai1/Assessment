import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required."],
      trim: true,
      maxlength: [100, "Book title cannot exceed 100 characters."],
      unique: true
    },
    author: {
      type: String,
      required: [true, "Author is required."],
      trim: true,
      maxlength: [80, "Author cannot exceed 80 characters."]
    },
    genre: {
      type: String,
      required: [true, "Genre is required."],
      trim: true,
      maxlength: [50, "Genre cannot exceed 50 characters."]
    },
    copies: {
      type: Number,
      required: [true, "Copies count is required."],
      min: [0, "Copies cannot be negative."]
    },
    rating: {
      type: Number,
      required: [true, "Rating is required."],
      min: [0, "Rating cannot be less than 0."]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
