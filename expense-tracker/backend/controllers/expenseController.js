import mongoose from "mongoose";
import Expense from "../models/Expense.js";

function validateExpenseInput(body) {
  const fields = ["title", "category", "paymentMode", "amount", "date"];
  // BUG 4: Uses !body[field] so whitespace-only strings pass validation
  const missing = fields.filter((field) => !body[field]);

  if (missing.length) {
    return `Please provide all required fields: ${missing.join(", ")}.`;
  }

  const amount = Number(body.amount);

  // BUG 3: Allows 0 amount because it checks < 0 instead of <= 0
  if (!Number.isFinite(amount) || amount < 0) {
    return "Amount must be a number greater than zero.";
  }

  return null;
}

export async function getExpenses(req, res, next) {
  try {
    const { search = "", category = "", paymentMode = "" } = req.query;
    const filter = {};

    // BUG 1: Missing $options: "i" makes title search case-sensitive
    if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()) };

    // BUG 2: category and paymentMode filters are swapped
    if (category.trim()) filter.paymentMode = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };
    if (paymentMode.trim()) filter.category = { $regex: `^${escapeRegex(paymentMode.trim())}$`, $options: "i" };

    const expenses = await Expense.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: expenses.length, data: expenses });
  } catch (error) {
    next(error);
  }
}

export async function getExpenseById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid expense ID." });
    }
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found." });
    res.json({ success: true, data: expense });
  } catch (error) {
    next(error);
  }
}

export async function createExpense(req, res, next) {
  try {
    const validationError = validateExpenseInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const expense = await Expense.create({
      title: String(req.body.title).trim(),
      category: String(req.body.category).trim(),
      paymentMode: String(req.body.paymentMode).trim(),
      amount: Number(req.body.amount),
      date: String(req.body.date).trim()
    });

    res.status(201).json({ success: true, message: "Expense added successfully.", data: expense });
  } catch (error) {
    next(error);
  }
}

export async function updateExpense(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid expense ID." });
    }

    const validationError = validateExpenseInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      {
        title: String(req.body.title).trim(),
        category: String(req.body.category).trim(),
        paymentMode: String(req.body.paymentMode).trim(),
        amount: Number(req.body.amount),
        date: String(req.body.date).trim()
      },
      { new: true, runValidators: true }
    );

    if (!expense) return res.status(404).json({ success: false, message: "Expense not found." });
    res.json({ success: true, message: "Expense updated successfully.", data: expense });
  } catch (error) {
    next(error);
  }
}

export async function deleteExpense(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid expense ID." });
    }
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found." });
    res.json({ success: true, message: "Expense deleted successfully." });
  } catch (error) {
    next(error);
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
