import mongoose from "mongoose";
import Student from "../models/Student.js";

function validateStudentInput(body) {
  const fields = ["name", "course", "department", "fees", "cgpa"];
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return `Please provide all required fields: ${missing.join(", ")}.`;
  }

  const fees = Number(body.fees);
  const cgpa = Number(body.cgpa);

  // BUG 4: Allows 0 fees because it checks < 0 instead of <= 0
  if (!Number.isFinite(fees) || fees < 0) {
    return "Fees must be a number greater than zero.";
  }

  // BUG 3: Missing upper bound check (cgpa > 10)
  if (!Number.isFinite(cgpa) || cgpa < 0) {
    return "CGPA must be a number between 0 and 10.";
  }

  return null;
}

export async function getStudents(req, res, next) {
  try {
    const { search = "", course = "", department = "" } = req.query;
    const filter = {};

    // BUG 1: Missing $options: "i" makes search case-sensitive
    if (search.trim()) filter.name = { $regex: escapeRegex(search.trim()) };

    // BUG 2: course and department filters are swapped
    if (course.trim()) filter.department = { $regex: `^${escapeRegex(course.trim())}$`, $options: "i" };
    if (department.trim()) filter.course = { $regex: `^${escapeRegex(department.trim())}$`, $options: "i" };

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    next(error);
  }
}

export async function getStudentById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID." });
    }
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
}

export async function createStudent(req, res, next) {
  try {
    const validationError = validateStudentInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const studentName = String(req.body.name).trim();
    const existingStudent = await Student.findOne({
      name: { $regex: `^${escapeRegex(studentName)}$`, $options: "i" }
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "Student already exists."
      });
    }

    const student = await Student.create({
      name: studentName,
      course: String(req.body.course).trim(),
      department: String(req.body.department).trim(),
      fees: Number(req.body.fees),
      cgpa: Number(req.body.cgpa)
    });

    res.status(201).json({ success: true, message: "Student added successfully.", data: student });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Student already exists." });
    }
    next(error);
  }
}

export async function updateStudent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID." });
    }

    const validationError = validateStudentInput(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name: String(req.body.name).trim(),
        course: String(req.body.course).trim(),
        department: String(req.body.department).trim(),
        fees: Number(req.body.fees),
        cgpa: Number(req.body.cgpa)
      },
      { new: true, runValidators: true }
    );

    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, message: "Student updated successfully.", data: student });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "Student already exists." });
    }
    next(error);
  }
}

export async function deleteStudent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid student ID." });
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, message: "Student deleted successfully." });
  } catch (error) {
    next(error);
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
