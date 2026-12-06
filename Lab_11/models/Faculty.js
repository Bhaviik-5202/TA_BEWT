const mongoose = require("mongoose");

// Create Faculty Schema
const facultySchema = new mongoose.Schema({
  facultyId: Number,
  name: String,
  email: String,
  department: String,
  subject: String,
  salary: Number,
});

// Create Model
const Faculty = mongoose.model("Faculty", facultySchema);

module.exports = Faculty;
