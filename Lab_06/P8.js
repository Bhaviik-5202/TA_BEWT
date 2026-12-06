const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "source.txt");
const backupPath = path.join(__dirname, "backup.txt");

fs.copyFile(sourcePath, backupPath, (error) => {
  if (error) {
    console.log("Copy Error:", error.message);
    return;
  }
  console.log("File copied to backup.txt successfully.");
});
