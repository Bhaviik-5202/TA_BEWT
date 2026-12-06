// path.isAbsolute() checks whether a given path is absolute and returns a boolean.
const path = require("path");

const inputPath = "folder/subfolder/file.txt";

if (path.isAbsolute(inputPath)) {
  console.log("Absolute Path");
} else {
  console.log("Relative Path");
}

// Output:
// Relative Path

/*
Absolute Path: A path that starts from the root directory.
Example: C:/Users/Student/Desktop/file.txt

Relative Path: A path that is defined based on the current working directory.
Example: documents/file.txt

Difference:
Absolute path provides the complete location of a file.
Relative path provides the location relative to the current directory.

Important: path.isAbsolute() checks whether the given path is absolute or relative.
*/