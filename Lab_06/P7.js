const fs = require("fs");
const path = require("path");

const dirPath = path.join(__dirname, "documents");

fs.readdir(dirPath, (error, files) => {
  if (error) {
    console.log("Unable to read folder:", error.message);
    return;
  }
  files.forEach((file) => console.log(file));
});
