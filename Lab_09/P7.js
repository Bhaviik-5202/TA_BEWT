const express = require("express");

const app = express();
const PORT = 3000;

// Sample dataset of 25 items
const items = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  title: `Item ${index + 1}`,
  category: index % 2 === 0 ? "Even" : "Odd",
}));

// Pagination using query parameters: /items?page=2&limit=5
app.get("/items", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.max(1, parseInt(req.query.limit, 10) || 5);

  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = items.slice(startIndex, endIndex);

  res.json({
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
    data: paginatedItems,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P7 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
