const fs = require("fs");

let text = "Welcome to Node.js";

fs.writeFile("output.txt", text, (err) => {

  if (err) {
    console.log(err);
    return;
  }

  console.log("File written successfully");
});