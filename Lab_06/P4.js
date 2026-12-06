const fs = require("fs");

let text = "\nLearning File System Module";

fs.appendFile("output.txt", text, (err) => {

  if (err) {
    console.log(err);
    return;
  }

  console.log("Data appended successfully");
});