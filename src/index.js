import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ message: "Hello there" }));
  }
});

server.listen(process.env.PORT, process.env.HOSTNAME, () => {
  console.log("server started");
});
