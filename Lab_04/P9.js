// os.uptime() returns the system uptime in seconds since the last boot.
const os = require("os");

const uptimeSeconds = os.uptime();
const uptimeHours = uptimeSeconds / 3600;

console.log("Uptime in Seconds:", uptimeSeconds);
console.log("Uptime in Hours:", uptimeHours.toFixed(2));

// Output:
// Uptime in Seconds: 6088.5
// Uptime in Hours: 1.69

