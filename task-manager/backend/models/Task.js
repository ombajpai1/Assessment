import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required."],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters."],
      unique: true
    },
    assignee: {
      type: String,
      required: [true, "Assignee is required."],
      trim: true,
      maxlength: [60, "Assignee cannot exceed 60 characters."]
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      trim: true,
      maxlength: [50, "Category cannot exceed 50 characters."]
    },
    estimatedHours: {
      type: Number,
      required: [true, "Estimated hours is required."],
      min: [0, "Estimated hours cannot be negative."]
    },
    priority: {
      type: Number,
      required: [true, "Priority is required."],
      min: [1, "Priority must be at least 1."]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
