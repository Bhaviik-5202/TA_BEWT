const fs = require("fs");

fs.unlink("temp.txt", (err) => {

  if (err) {
    console.log("Error:", err.message);
    return;
  }

  console.log("File deleted successfully");
});