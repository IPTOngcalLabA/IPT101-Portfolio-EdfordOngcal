const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Personal Info Server</title>
    </head>
    <body>
      <h1>Edford Mac Clellan Ulep Ongcal</h1>
      <h3>BSIT - 2nd Year</h3>
      <p>I am a BSIT student learning about javascript.</p>
      <hr />
      <ul>
        <li>JavaScript</li>
        <li>Python</li>
        <li>JAVA</li>
        <li>PHP</li>
      </ul>
    </body>
    </html>
  `);
});

server.listen(4000, () => {
  console.log("Personal Info Server running at http://localhost:4000");
});