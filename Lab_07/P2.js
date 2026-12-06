const http = require("http");

const server = http.createServer((req, res) => {

  if (req.url === "/") {
    res.end(`
            <h1>Home Page</h1>
            <p>Welcome to our website!</p>
        `);
  }
  else if (req.url === "/about") {
    res.end(`
            <h1>About Us</h1>
            <p>We are learning Node.js.</p>
        `);
  }
  else if (req.url === "/services") {
    res.end(`
            <h1>Our Services</h1>
            <p>We provide Web Development services.</p>
        `);
  }
  else if (req.url === "/contact") {
    res.end(`
            <h1>Contact Us</h1>
            <p>Email: er.bhavik5202@gmail.com</p>
        `);
  }
  else if (req.url === "/help") {
    res.end(`
            <h1>Help Page</h1>
            <p>How can we help you?</p>
        `);
  }
  else {
    res.end("<h1>404 - Page Not Found</h1>");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
