const fs = require("fs");
const path = require("path");

const watchPath = path.join(__dirname, "watchme.txt");

const watcher = fs.watch(watchPath, (eventType) => {
  if (eventType === "change") {
    console.log("File Changed");
  }
});

console.log("Watching watchme.txt. Save changes to test.");

// Close watcher cleanly on Ctrl+C
process.on("SIGINT", () => {
  watcher.close();
  process.exit(0);
});
