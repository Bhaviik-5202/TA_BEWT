const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Library Management API is Running");
});

// Book Routes
app.use("/api/books", bookRoutes);

// Connect MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/LibraryDB")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// Start Server
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
