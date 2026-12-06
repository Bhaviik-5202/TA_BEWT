const express = require("express");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Wireless Mouse", category: "electronics", price: 699, inStock: true },
  { id: 2, name: "Mechanical Keyboard", category: "electronics", price: 2499, inStock: true },
  { id: 3, name: "USB-C Hub", category: "electronics", price: 1299, inStock: false },
  { id: 4, name: "Cotton T-Shirt", category: "clothing", price: 499, inStock: true },
  { id: 5, name: "Denim Jacket", category: "clothing", price: 1999, inStock: true },
  { id: 6, name: "Node.js Guide", category: "books", price: 599, inStock: true },
  { id: 7, name: "NestJS Handbook", category: "books", price: 899, inStock: false },
];

// Filter products by route param (:category) + query params (minPrice, maxPrice, inStock, search, sort)
app.get("/products/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const { minPrice, maxPrice, inStock, search, sort } = req.query;

  let filtered = products.filter((p) =>
    category === "all" ? true : p.category.toLowerCase() === category
  );

  if (minPrice !== undefined) {
    const min = Number(minPrice);
    if (!Number.isNaN(min)) {
      filtered = filtered.filter((p) => p.price >= min);
    }
  }

  if (maxPrice !== undefined) {
    const max = Number(maxPrice);
    if (!Number.isNaN(max)) {
      filtered = filtered.filter((p) => p.price <= max);
    }
  }

  if (inStock !== undefined) {
    const stockBool = inStock === "true";
    filtered = filtered.filter((p) => p.inStock === stockBool);
  }

  if (search) {
    const term = search.toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(term));
  }

  if (sort === "asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  res.json({
    category,
    filters: { minPrice, maxPrice, inStock, search, sort },
    count: filtered.length,
    products: filtered,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P8 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
