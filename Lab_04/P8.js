// os.userInfo() returns details about the current OS user (username, home directory, shell).
const os = require("os");

const user = os.userInfo();

console.log("Username:", user.username);
console.log("Home Directory:", user.homedir);
console.log("Shell:", user.shell);

// Output:
// Username: erbha
// Home Directory: C:\Users\erbha
// Shell: null

