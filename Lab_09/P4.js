const express = require("express");

const app = express();
const PORT = 3000;

// Query parameters: /search?keyword=express&category=backend
app.get("/search", (req, res) => {
  const { keyword = "", category = "all" } = req.query;
  res.json({
    message: "Query parameters received",
    keyword,
    category,
    rawQuery: req.query,
  });
});

// Query parameters: /greet?name=Riya&city=Rajkot
app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  const city = req.query.city || "Unknown";
  res.send(`Hello ${name} from ${city}!`);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P4 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
