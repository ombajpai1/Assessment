import mongoose from "mongoose";
import Task from "../models/Task.js";

function validateTaskInput(body) {
  const fields = ["title", "assignee", "category", "estimatedHours", "priority"];
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return `Please provide all required fields: ${missing.join(", ")}.`;
  }

  const estimatedHours = Number(body.estimatedHours);
  const priority = Number(body.priority);

  // BUG 3: Allows 0 estimatedHours because it checks < 0 instead of <= 0
  if (!Number.isFinite(estimatedHours) || estimatedHours < 0) {
    return "Estimated hours must be a number greater than zero.";
  }

  // BUG 4: Missing upper bound check (priority > 5)
  if (!Number.isFinite(priority) || priority < 1) {
    return "Priority must be a number between 1 and 5.";
  }

  return null;
}

export async function getTasks(req, res, next) {
  try {
    const { search = "", assignee = "", category = "" } = req.query;
    const filter = {};

    // BUG 1: Missing $options: "i" makes title search case-sensitive
    if (search.trim()) filter.title = { $regex: escapeRegex(search.trim()) };

    // BUG 2: assignee and category filters are swapped
    if (assignee.trim()) filter.category = { $regex: `^${escapeRegex(assignee.trim())}$`, $options: "i" };
    if (category.trim()) filter.assignee = { $regex: `^${escapeRegex(category.trim())}$`, $options: "i" };

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
}

export async function getTaskById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const validationError = validateTaskInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const title = String(req.body.title).trim();
    const existingTask = await Task.findOne({
      title: { $regex: `^${escapeRegex(title)}$`, $options: "i" }
    });

    if (existingTask) {
      return res.status(409).json({ success: false, message: "Task already exists." });
    }

    const task = await Task.create({
      title,
      assignee: String(req.body.assignee).trim(),
      category: String(req.body.category).trim(),
      estimatedHours: Number(req.body.estimatedHours),
      priority: Number(req.body.priority)
    });

    res.status(201).json({ success: true, message: "Task added successfully.", data: task });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Task already exists." });
    }
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }

    const validationError = validateTaskInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title: String(req.body.title).trim(),
        assignee: String(req.body.assignee).trim(),
        category: String(req.body.category).trim(),
        estimatedHours: Number(req.body.estimatedHours),
        priority: Number(req.body.priority)
      },
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task updated successfully.", data: task });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Task already exists." });
    }
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
