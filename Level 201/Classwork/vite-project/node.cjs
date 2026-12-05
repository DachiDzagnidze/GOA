const http = require("node:http");

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/sum") {
    const num1 = url.searchParams.get("num1");
    const num2 = url.searchParams.get("num2");

    const result = Number(num1) + Number(num2);

    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    });

    return res.end(JSON.stringify({ result }));
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(3600);