// path.basename() and path.extname() extract the file name and extension from __filename, while __dirname gives the folder path.
const path = require("path");

console.log("Directory Name:", __dirname);
console.log("File Name:", path.basename(__filename));
console.log("File Extension:", path.extname(__filename));
console.log("Full Path:", __filename);

// Output:
// Directory Name: D:\TA BACKEND\BEWT Lab Solution\Lab_04
// File Name: P1.js
// File Extension: .js
// Full Path: D:\TA BACKEND\BEWT Lab Solution\Lab_04\P1.js
