// exec() runs a shell command in a child process and buffers its stdout and stderr for a callback.
const { exec } = require("child_process");

exec("node --version", (error, stdout, stderr) => {
  if (error) {
    console.error("Execution Error:", error.message);
    return;
  }
  if (stderr) {
    console.error(stderr);
  }
  console.log("Node.js Version:", stdout.trim());
});

// Output:
// Node.js Version: v26.13.0




/*
child_process: A core module used to execute system commands.

exec(): Executes a shell command in a child process.

node --version: Checks the currently installed Node.js version.

stdout: Contains the command output.

stderr: Contains error output.

error: Contains an error if the command execution fails.
*/