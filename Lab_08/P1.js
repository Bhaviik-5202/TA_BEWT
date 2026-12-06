const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello World from ExpressJS</h1>");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});


/*
Explanation:

1. const express = require("express");
   - Imports the Express.js framework.

2. const app = express();
   - Creates an Express application instance.

3. app.get("/", (req, res) => {
       res.send("<h1>Hello World from ExpressJS</h1>");
     });
   - Defines a route handler for the root URL ("/").
   - When a GET request is made to the root, it sends the HTML response.

4. app.listen(3000, () => {
     console.log("Server running at http://localhost:3000");
   });
   - Starts the server and makes it listen for incoming requests on port 3000.

How to Run:
1. Save the code as app.js.
2. Open a terminal in the same directory.
3. Run: node app.js
4. Open http://localhost:3000 in your browser.
*/