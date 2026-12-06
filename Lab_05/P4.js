// new URL() parses a URL string into structured properties such as protocol, hostname, pathname, and searchParams.
const myURL = new URL(
  "https://example.com:8080/products/list?category=books&page=2"
);

console.log("Protocol:", myURL.protocol);
console.log("Hostname:", myURL.hostname);
console.log("Pathname:", myURL.pathname);

console.log("Query Parameters:");
for (const [key, value] of myURL.searchParams) {
  console.log(key + ":", value);
}

// Output:


// Protocol: https:
// Hostname: example.com
// Pathname: /products/list


// Query Parameters:
// category: books
// page: 2

