import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required."],
      trim: true,
      maxlength: [80, "Student name cannot exceed 80 characters."],
      unique: true
    },
    course: {
      type: String,
      required: [true, "Course is required."],
      trim: true,
      maxlength: [60, "Course cannot exceed 60 characters."]
    },
    department: {
      type: String,
      required: [true, "Department is required."],
      trim: true,
      maxlength: [60, "Department cannot exceed 60 characters."]
    },
    fees: {
      type: Number,
      required: [true, "Fees is required."],
      min: [0, "Fees cannot be negative."]
    },
    cgpa: {
      type: Number,
      required: [true, "CGPA is required."],
      min: [0, "CGPA cannot be less than 0."]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
