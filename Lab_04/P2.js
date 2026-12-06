// path.join() combines path segments into a single normalized path using the OS separator.
// path.join() combines path segments into a single normalized path using the OS separator.
const path = require("path");

const result = path.join("users", "arjun", "document", "project");
console.log("Joined Path:", result);

// Output:
// Joined Path: users\arjun\document\project


