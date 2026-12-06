// spawn() launches a new process for a command and streams its stdout, stderr, and close event.
const { spawn } = require("child_process");

const child = spawn("cmd", ["/c", "dir"]);

child.stdout.on("data", (data) => {
  process.stdout.write(data);
});

child.stderr.on("data", (data) => {
  process.stderr.write(data);
});

child.on("close", (code) => {
  console.log("Process exited with code:", code);
});

// Output:
//  Volume in drive D is New Volume
//  Volume Serial Number is 9EC5-88DE
//
//  Directory of D:\TA BACKEND\BEWT Lab Solution
//
// 01-12-2026  18:38    <DIR>          .
// 01-12-2026  11:11    <DIR>          ..
// 30-11-2026  10:41            48,082 Backend_Web_Technology_Lab_1_to_5_Solutions.pdf
// 01-12-2026  10:57            40,929 Backend_Web_Technology_Lab_6_to_10_Solutions.pdf
// 01-12-2026  18:42    <DIR>          Lab_01
// 01-12-2026  19:35    <DIR>          Lab_02
// 01-12-2026  19:38    <DIR>          Lab_03
// 30-11-2026  23:26    <DIR>          Lab_04
// 30-11-2026  23:27    <DIR>          Lab_05
// 01-12-2026  11:02    <DIR>          Lab_06
// 01-12-2026  11:03    <DIR>          Lab_07
// 01-12-2026  11:05    <DIR>          Lab_08
// 01-12-2026  11:06    <DIR>          Lab_09
// 01-12-2026  11:06    <DIR>          Lab_10
// 30-11-2026  10:28         4,047,759 Updated_2501CS402-Backend-Web-Technology-Lab-Manual-Updated.docx
//                3 File(s)      4,136,770 bytes
//               12 Dir(s)  153,975,750,656 bytes free
// Process exited with code: 0

