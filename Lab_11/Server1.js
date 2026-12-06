const express = require("express");
const mongoose = require("mongoose");
const Faculty = require("./models/Faculty");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/FacultyDB")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// CREATE - Insert Faculty
app.post("/faculty", async (req, res) => {
  const faculty = await Faculty.create(req.body);
  res.send("Faculty Added Successfully");
});

// READ - Display All Faculty
app.get("/faculty", async (req, res) => {
  const data = await Faculty.find();
  res.json(data);
});

// READ - Display Faculty By ID
app.get("/faculty/:id", async (req, res) => {
  const data = await Faculty.findById(req.params.id);

  if (!data) {
    return res.status(404).send("Faculty Not Found");
  }

  res.json(data);
});

// UPDATE - Update Faculty
app.put("/faculty/:id", async (req, res) => {
  const data = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!data) {
    return res.status(404).send("Faculty Not Found");
  }

  res.json(data);
});

// DELETE - Delete Faculty
app.delete("/faculty/:id", async (req, res) => {
  const data = await Faculty.findByIdAndDelete(req.params.id);

  if (!data) {
    return res.status(404).send("Faculty Not Found");
  }

  res.send("Faculty Deleted Successfully");
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
