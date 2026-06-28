import express from "express";
import mongoose from "mongoose";
import Router from "./Routes.js";
const app = express();

const port = 3000;

app.use(express.json());

mongoose.connect(
  "mongodb://admin:admin@localhost:27017/myapp?authSource=admin",
);

const db = mongoose.connection;

db.on("error", () => {
  console.log("connection Error!");
});

db.once("open", () => {
  console.log("connect to DB!");
});

app.use(Router);

app.listen(port, () => {
  console.log(`Server Started on port ${port}`);
});
