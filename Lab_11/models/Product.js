const mongoose = require("mongoose");

// Create Product Schema
const productSchema = new mongoose.Schema({
  productId: Number,
  productName: String,
  price: Number,
  quantity: Number,
  category: String,
});

// Create Model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
