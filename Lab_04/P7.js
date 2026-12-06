// os.totalmem() and os.freemem() return total and free system memory in bytes.
const os = require("os");

const totalMemory = os.totalmem() / 1024 ** 3;
const freeMemory = os.freemem() / 1024 ** 3;

console.log("Total Memory:", totalMemory.toFixed(2), "GB");
console.log("Free Memory:", freeMemory.toFixed(2), "GB");

// Output:
// Total Memory: 15.32 GB
// Free Memory: 4.91 GB

