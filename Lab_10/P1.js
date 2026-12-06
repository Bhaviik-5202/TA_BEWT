const express = require("express");

const app = express();

// Middleware 1: Logger Middleware
app.use((req, res, next) => {
  console.log("Request Method:", req.method);
  console.log("Request URL:", req.url);

  next();
});

// Middleware 2: Time Middleware
app.use((req, res, next) => {
  console.log("Request Time:", new Date());

  next();
});

app.get("/", (req, res) => {  
  res.send("Hello! Middleware Example in Express.js");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});



/*
Middleware Syntax:
const middleware = (req, res, next) => {
  // Operations
  next();  // CRITICAL: Pass control to next middleware
};
*/


/*
Common Middleware:
1. Application-level Middleware: Uses app.use()
2. Route-specific Middleware: Applied to a specific route
3. Built-in Middleware: express.static(), express.json()
4. Error-handling Middleware: (err, req, res, next)
5. Third-Party Middleware: E.g., morgan for logging
*/
