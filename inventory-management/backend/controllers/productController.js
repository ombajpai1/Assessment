import mongoose from "mongoose";
import Product from "../models/Product.js";

function validateProductInput(body) {
  const fields = ["name", "sku", "category", "unitPrice", "quantity"];
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return `Please provide all required fields: ${missing.join(", ")}.`;
  }

  const unitPrice = Number(body.unitPrice);
  const quantity = Number(body.quantity);

  // BUG 3: Allows 0 unitPrice because it checks < 0 instead of <= 0
  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    return "Unit price must be a number greater than zero.";
  }

  // BUG 4: Missing negative quantity check (quantity < 0)
  if (!Number.isFinite(quantity)) {
    return "Quantity must be a valid number.";
  }

  return null;
}

export async function getProducts(req, res, next) {
  try {
    const { search = "", sku = "", category = "" } = req.query;
    const filter = {};

    // BUG 1: Missing $options: "i" makes product name search case-sensitive
    if (search.trim()) filter.name = { $regex: escapeRegex(search.trim()) };

    // BUG 2: sku and category filters are swapped
    if (sku.trim()) filter.category = { $regex: `^${escapeRegex(sku.trim())}$`, $options: "i" };
    if (category.trim()) filter.sku = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID." });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found." });
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req, res, next) {
  try {
    const validationError = validateProductInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const sku = String(req.body.sku).trim();
    const existingProduct = await Product.findOne({
      sku: { $regex: `^${escapeRegex(sku)}$`, $options: "i" }
    });

    if (existingProduct) {
      return res.status(409).json({ success: false, message: "SKU already exists." });
    }

    const product = await Product.create({
      name: String(req.body.name).trim(),
      sku,
      category: String(req.body.category).trim(),
      unitPrice: Number(req.body.unitPrice),
      quantity: Number(req.body.quantity)
    });

    res.status(201).json({ success: true, message: "Product added successfully.", data: product });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "SKU already exists." });
    }
    next(error);
  }
}

export async function updateProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID." });
    }

    const validationError = validateProductInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: String(req.body.name).trim(),
        sku: String(req.body.sku).trim(),
        category: String(req.body.category).trim(),
        unitPrice: Number(req.body.unitPrice),
        quantity: Number(req.body.quantity)
      },
      { new: true, runValidators: true }
    );

    if (!product) return res.status(404).json({ success: false, message: "Product not found." });
    res.json({ success: true, message: "Product updated successfully.", data: product });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "SKU already exists." });
    }
    next(error);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID." });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found." });
    res.json({ success: true, message: "Product deleted successfully." });
  } catch (error) {
    next(error);
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
