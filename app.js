const express = require("express");
var cors = require("cors");
const mongoose = require("mongoose");
const Routes = require("./api/routes/Router")

const app = express();
app.use(express.json());
app.use(cors());
app.use("/", Routes);

const mongooseLink ="mongodb+srv://Hadi:123456780@cluster0.7femoud.mongodb.net/"
mongoose.connect(mongooseLink);

mongoose.connection.on("connected", () => {
  console.log("mongo connected");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

module.exports = app;