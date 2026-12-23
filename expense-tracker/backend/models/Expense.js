import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Expense title is required."],
      trim: true,
      maxlength: [80, "Title cannot exceed 80 characters."]
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      maxlength: [50, "Category cannot exceed 50 characters."]
    },
    paymentMode: {
      type: String,
      required: [true, "Payment mode is required."],
      trim: true,
      maxlength: [40, "Payment mode cannot exceed 40 characters."]
    },
    amount: {
      type: Number,
      required: [true, "Amount is required."],
      min: [0, "Amount cannot be negative."]
    },
    date: {
      type: String,
      required: [true, "Date is required."],
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
