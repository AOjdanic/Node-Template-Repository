import { env } from "./lib/env.ts";
import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.status(200).json({ message: "Hello there" });
});

app.listen(env.PORT, env.HOSTNAME, () => {
  console.log("server started");
});
