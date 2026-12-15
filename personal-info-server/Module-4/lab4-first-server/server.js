const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h1 style=\"color: blue\">Home Page</h1>" +
        "<p style=\"color: green\">Welcome to my Node.js Web Server.</p>"
    );
  } else if (req.url === "/profile") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h1 style=\"color: blue\">Edford Mac Clellan Ulep Ongcal</h1>" +
        "<p style=\"color: green\"><strong>Year &amp; Section:</strong> 2nd Year BSIT</p>" +
        "<p style=\"color: purple\"><strong>Favorite Programming Language:</strong> Python</p>"
    );
  } else if (req.url === "/courses") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h1 style=\"color: blue\">IT Courses</h1>" +
        "<ul style=\"color: green\">" +
        "<li>Integrative Programming and Technologies</li>" +
        "<li>Data Structures and Algorithms</li>" +
        "<li>Web Systems and Technologies</li>" +
        "<li>Database Management Systems</li>" +
        "</ul>"
    );
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      "<h1 style=\"color: red\">404 - Page Not Found</h1>" +
        "<p style=\"color: red\">The requested route does not exist.</p>"
    );
  }
});

server.listen(3000, () => {
  console.log("Multi-route server running at http://localhost:3000");
});