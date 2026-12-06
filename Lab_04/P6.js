// os.type(), os.release(), os.platform(), and os.arch() return the OS name, version, platform, and CPU architecture.
const os = require("os");

console.log("Operating System:", os.type());
console.log("Release Version:", os.release());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());

// Output:
// Operating System: Windows_NT
// Release Version: 10.0.26300
// Platform: win32
// Architecture: x64

