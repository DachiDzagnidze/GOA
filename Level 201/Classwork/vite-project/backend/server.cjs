const http = require("node:http");

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  const num1 = url.searchParams.get("num1");
  const num2 = url.searchParams.get("num2");

  const sum = Number(num1) + Number(num2);

  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  });

  res.end(JSON.stringify({ result: sum }));
});

server.listen(3600, () => {
  console.log("Backend running on http://localhost:3600");
});