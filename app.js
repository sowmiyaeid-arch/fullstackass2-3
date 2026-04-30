const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Kubernetes 🚀");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on 0.0.0.0");
});