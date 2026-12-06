const http = require("http");

const server = http.createServer((req, res) => {

  // res.writeHead(200, { 'Content-Type': 'text/html' });

  res.end("<h1>Hello World</h1>");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});


/*
http: A core module used to create HTTP servers.

createServer(): Creates an HTTP server.

req: Contains information about the incoming request.

res: Used to send a response to the client.

writeHead(): Sets the HTTP status code and response headers.

200: Indicates that the request is successful.

Content-Type: Specifies the type of response content.

end(): Sends the response and ends the request.

listen(): Starts the server on the specified port.
*/