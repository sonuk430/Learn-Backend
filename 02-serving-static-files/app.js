import express from "express";
import { open } from "fs/promises";

const app = express();
const port = 4000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
