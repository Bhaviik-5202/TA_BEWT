const fs = require("fs");

fs.mkdir("my-data", (err) => {

  if (err) {
    if (err.code === "EEXIST") {
      console.log("Folder already exists");
    } else {
      console.log(err.message);
    }

    return;
  }

  console.log("Folder created successfully");
});