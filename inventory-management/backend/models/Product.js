import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required."],
      trim: true,
      maxlength: [80, "Product name cannot exceed 80 characters."]
    },
    sku: {
      type: String,
      required: [true, "SKU is required."],
      trim: true,
      maxlength: [40, "SKU cannot exceed 40 characters."],
      unique: true
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      maxlength: [50, "Category cannot exceed 50 characters."]
    },
    unitPrice: {
      type: Number,
      required: [true, "Unit price is required."],
      min: [0, "Unit price cannot be negative."]
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required."]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
