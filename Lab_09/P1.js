const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Demonstrate different HTTP methods using route handlers
app.get("/users", (req, res) => {
  res.json({ method: "GET", message: "Fetched all users" });
});

app.post("/users", (req, res) => {
  res.status(201).json({
    method: "POST",
    message: "Created a new user",
    data: req.body,
  });
});

app.put("/users/:id", (req, res) => {
  res.json({
    method: "PUT",
    message: `Replaced user with ID ${req.params.id}`,
    data: req.body,
  });
});

app.patch("/users/:id", (req, res) => {
  res.json({
    method: "PATCH",
    message: `Partially updated user with ID ${req.params.id}`,
    data: req.body,
  });
});

app.delete("/users/:id", (req, res) => {
  res.json({
    method: "DELETE",
    message: `Deleted user with ID ${req.params.id}`,
  });
});

// Chained route handlers with app.route()
app
  .route("/books")
  .get((req, res) => res.send("GET: List of all books"))
  .post((req, res) => res.status(201).send("POST: Added a new book"));

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P1 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
