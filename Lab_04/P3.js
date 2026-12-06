// path.normalize() cleans up redundant slashes and resolves relative segments in a path.
const path = require("path");

const inputPath = "//folder//subfolder////file.txt";
const cleanPath = path.normalize(inputPath);

console.log("Normalized Path:", cleanPath);

// Output:
// Normalized Path: \\folder\subfolder\file.txt

