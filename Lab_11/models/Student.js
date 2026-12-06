const mongoose = require("mongoose");

// Create Student Schema
const studentSchema = new mongoose.Schema({
  studentId: Number,
  name: String,
  email: String,
  semester: Number,
  branch: String,
});

// Create Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
