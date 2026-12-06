
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

// Home Page
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Home Page</h1>");
});

// About Page
app.get("/about", (req, res) => {
  fs.readFile(path.join(__dirname, "pages", "about.txt"), "utf8", (err, data) => {
    if (err) {
      res.send("Error Reading About File");
    } else {
      res.send(`<pre>${data}</pre>`);
    }
  });
});

// Contact Page
app.get("/contact", (req, res) => {
  fs.readFile(path.join(__dirname, "pages", "contact.txt"), "utf8", (err, data) => {
    if (err) {
      res.send("Error Reading Contact File");
    } else {
      res.send(`<pre>${data}</pre>`);
    }
  });
});

// Help Page
app.get("/help", (req, res) => {
  fs.readFile(path.join(__dirname, "pages", "help.txt"), "utf8", (err, data) => {
    if (err) {
      res.send("Error Reading Help File");
    } else {
      res.send(`<pre>${data}</pre>`);
    }
  });
});

// Services Page
app.get("/services", (req, res) => {
  fs.readFile(path.join(__dirname, "pages", "services.txt"), "utf8", (err, data) => {
    if (err) {
      res.send("Error Reading Services File");
    } else {
      res.send(`<pre>${data}</pre>`);
    }
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
