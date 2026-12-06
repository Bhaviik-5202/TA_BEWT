const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/StudentDB")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// CREATE - Add Student
app.post("/student", async (req, res) => {
  const student = await Student.create(req.body);
  res.send("Student Added Successfully");
});

// READ - Get All Students
app.get("/student", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// READ - Get Student By ID
app.get("/student/:id", async (req, res) => {
  const data = await Student.findById(req.params.id);

  if (!data) {
    return res.status(404).send("Student Not Found");
  }

  res.json(data);
});

// UPDATE - Update Student
app.put("/student/:id", async (req, res) => {
  const data = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!data) {
    return res.status(404).send("Student Not Found");
  }

  res.json(data);
});

// DELETE - Delete Student
app.delete("/student/:id", async (req, res) => {
  const data = await Student.findByIdAndDelete(req.params.id);

  if (!data) {
    return res.status(404).send("Student Not Found");
  }

  res.send("Student Deleted Successfully");
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
