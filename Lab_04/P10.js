// os.cpus() returns details for each logical CPU core, and os.networkInterfaces() returns network interface addresses.
const os = require("os");

const cpus = os.cpus();

console.log("Number of CPU Cores:", cpus.length);

cpus.forEach((cpu, index) => {
  console.log("Core", index + 1, "Model:", cpu.model);
});

console.log("Network Interfaces:");
console.log(os.networkInterfaces());

// Output:
// Number of CPU Cores: 12
// Core 1 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 2 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 3 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 4 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 5 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 6 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 7 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 8 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 9 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 10 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 11 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Core 12 Model: AMD Ryzen 5 7535HS with Radeon Graphics
// Network Interfaces:
// {
//   'Wi-Fi': [
//     {
//       address: 'fe80::9871:2b7e:88b5:2565',
//       netmask: 'ffff:ffff:ffff:ffff::',
//       family: 'IPv6',
//       mac: '90:de:80:48:23:57',
//       internal: false,
//       cidr: 'fe80::9871:2b7e:88b5:2565/64',
//       scopeid: 12
//     },
//     {
//       address: '10.120.15.88',
//       netmask: '255.255.0.0',
//       family: 'IPv4',
//       mac: '90:de:80:48:23:57',
//       internal: false,
//       cidr: '10.120.15.88/16'
//     }
//   ],
//   'Loopback Pseudo-Interface 1': [
//     {
//       address: '::1',
//       netmask: 'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff',
//       family: 'IPv6',
//       mac: '00:00:00:00:00:00',
//       internal: true,
//       cidr: '::1/128',
//       scopeid: 0
//     },
//     {
//       address: '127.0.0.1',
//       netmask: '255.0.0.0',
//       family: 'IPv4',
//       mac: '00:00:00:00:00:00',
//       internal: true,
//       cidr: '127.0.0.1/8'
//     }
//   ]
// }

