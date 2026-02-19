import express from "express";
import { readdir } from "fs/promises";

const app = express();

// CORS Enabling
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  next();
});

// File Serve & Download
app.use((req, res, next) => {
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }

  const serveStatic = express.static("storage");
  serveStatic(req, res, next);
});

// Serve Dir content
app.get("/", async (req, res) => {
  const fileList = await readdir("./storage");
  console.log(fileList);
  res.json(fileList);
});

app.listen(4000, () => {
  console.log(`Server Started`);
});
