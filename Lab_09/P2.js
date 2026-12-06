const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Try /student/101 or /greet/Arjun");
});

// Single route parameter: :id
app.get("/student/:id", (req, res) => {
  const studentId = req.params.id;
  res.json({
    message: `Student details for ID: ${studentId}`,
    params: req.params,
  });
});

// Single route parameter: :name
app.get("/greet/:name", (req, res) => {
  res.send(`Hello, ${req.params.name}! Welcome to ExpressJS.`);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P2 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
