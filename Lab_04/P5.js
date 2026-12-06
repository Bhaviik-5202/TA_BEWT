// path.resolve() resolves path segments into an absolute path from the current working directory.
const path = require("path");

const finalPath = path.resolve("folder", "subfolder", "app.js");
console.log("Resolved Path:", finalPath);

// Output:
// Resolved Path: D:\TA BACKEND\BEWT Lab Solution\folder\subfolder\app.js

