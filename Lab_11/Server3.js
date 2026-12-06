const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/ProductDB")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

// CREATE - Add Product
app.post("/product", async (req, res) => {
  const product = await Product.create(req.body);
  res.send("Product Added Successfully");
});

// READ - Get All Products
app.get("/product", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

// READ - Get Product By ID
app.get("/product/:id", async (req, res) => {
  const data = await Product.findById(req.params.id);

  if (!data) {
    return res.status(404).send("Product Not Found");
  }

  res.json(data);
});

// UPDATE - Update Product
app.put("/product/:id", async (req, res) => {
  const data = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!data) {
    return res.status(404).send("Product Not Found");
  }

  res.json(data);
});

// DELETE - Delete Product
app.delete("/product/:id", async (req, res) => {
  const data = await Product.findByIdAndDelete(req.params.id);

  if (!data) {
    return res.status(404).send("Product Not Found");
  }

  res.send("Product Deleted Successfully");
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
