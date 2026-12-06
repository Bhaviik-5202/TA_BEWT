const express = require("express");

const path = require("path");

const app = express();

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send("Static middleware is working.");
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));


// app.use(express.static("public"));

/*
express.static("public") makes files inside the public folder accessible via URL.
Example: public/hello.html → http://localhost:3000/hello.html
*/