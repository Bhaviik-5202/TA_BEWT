const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1>");
});

app.get("/profile", (req, res) => {
  res.send("<h1>Profile Page</h1>");
});

app.get("/help", (req, res) => {
  res.send("<h1>Help Page</h1>");
});

app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found</h1>");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
