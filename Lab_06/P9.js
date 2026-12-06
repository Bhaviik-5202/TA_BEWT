const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "config.json");

if (fs.existsSync(configPath)) {
  console.log("config.json exists.");
} else {
  console.log("config.json does not exist.");
}
