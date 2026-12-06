const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Home Page
app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1>");
});

// About Page
app.get("/about", (req, res) => {
  fs.readFile(
    path.join(__dirname, "pages", "about.txt"),
    "utf8",
    (error, data) => {
      if (error) return res.status(500).send("Unable to read About file");

      res.type("text/plain").send(data);
    },
  );
});

// Contact Page
app.get("/contact", (req, res) => {
  fs.readFile(
    path.join(__dirname, "pages", "contact.txt"),
    "utf8",
    (error, data) => {
      if (error) return res.status(500).send("Unable to read Contact file");

      res.type("text/plain").send(data);
    },
  );
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
