import http from "node:http";
import { env } from "./lib/env.ts";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "application/json");
    res.end(
      JSON.stringify({
        message: "Hello there",
      })
    );
  }
});

server.listen(env.PORT, env.HOSTNAME, () => {
  console.log("server started");
});
