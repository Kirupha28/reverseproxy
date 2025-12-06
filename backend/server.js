const express = require("express");
const mongoose = require("mongoose");
const app = express();

mongoose.connect("mongodb://mongo:27017/demo", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from backend!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
