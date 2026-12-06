const express = require("express");

const app = express();
const PORT = 3000;

// Find odd numbers from 1 till n (provided via route parameter)
app.get("/odd/:limit", (req, res) => {
  const limit = Number(req.params.limit);

  if (!Number.isInteger(limit) || limit < 1) {
    return res.status(400).json({
      error: "Please provide a positive integer limit in the route parameter.",
    });
  }

  const oddNumbers = [];
  for (let i = 1; i <= limit; i += 2) {
    oddNumbers.push(i);
  }

  res.json({
    limit,
    count: oddNumbers.length,
    oddNumbers,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P5 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
