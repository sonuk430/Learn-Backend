import express from "express";
import { createWriteStream } from "fs";

import { readdir, rename, rm } from "fs/promises";

const app = express();

// Body Parser
app.use(express.json());

// CORS Enabling
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "*");
  res.set("Access-Control-Allow-Headers", "*");
  next();
});

// File Serve & Download

app.get("/:filename", (req, res) => {
  const { filename } = req.params;
  if (req.query.action === "download") {
    res.set("Content-Disposition", "attachment");
  }
  res.sendFile(`${import.meta.dirname}/storage/${filename}`);
});

// Create File (Upload)
app.post("/:filename", (req, res) => {
  const writeStream = createWriteStream(`./storage/${req.params.filename}`);
  req.pipe(writeStream);
  req.on("end", () => {
    res.json({ message: "file uploaded" });
  });
});

// File rename(Update)
app.patch("/:filename", async (req, res) => {
  const { filename } = req.params;
  await rename(`./storage/${filename}`, `./storage/${req.body.newFilename}`);
  res.json({ Message: "File Renamed" });
});

// File Delete
app.delete("/:filename", async (req, res) => {
  const { filename } = req.params;
  const filePath = `./storage/${filename}`;
  try {
    await rm(filePath);
    res.json({ message: "File Deleted" });
  } catch (error) {
    res.status(404).json({ message: "file not Found" });
  }
});

// Serve Dir content
app.get("/", async (req, res) => {
  const fileList = await readdir("./storage");
  // console.log(fileList);
  res.json(fileList);
});

app.listen(4000, () => {
  console.log(`Server Started`);
});
