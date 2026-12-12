const http = require("http");

const server = http.createServer();
const PORT = 3000;

server.on("request", (req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Welcome to Level 231!" }));
  } else if (req.url === "/about" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "About Page" }));
  } else if (req.url === "/users" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(["Nika", "Luka", "Ana"]));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
