// A very small web server, only for the tests
const http = require("node:http");
const fs = require("node:fs");

http.createServer((request, response) => {
  response.setHeader("Content-Type", "text/html");
  response.end(fs.readFileSync("index.html"));
}).listen(3000);
