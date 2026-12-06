// Create a new URL object with base URL
const myURL = new URL('https://example.com');

// Append pathname
myURL.pathname = '/students';

// Append query parameters
myURL.searchParams.append('id', '101');
myURL.searchParams.append('name', 'Rahul');

// Print final URL
console.log('Final URL:', myURL.href);

// Output :
// Final URL: https://example.com/students?id=101&name=Rahul

