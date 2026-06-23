const express = require("express");

const app = express();

app.use(express.json());

// GET Request
app.get("/home", (req, res) => {
  res.json({
    message: "GET successfully requested",
  });
});

// POST Request
app.post("/home", (req, res) => {
  res.json({
    message: "POST successfully requested",
    data: req.body,
  });
});

// PUT Request
app.put("/home", (req, res) => {
  res.json({
    message: "PUT successfully requested",
  });
});

// DELETE Request
app.delete("/home", (req, res) => {
  res.json({
    message: "DELETE successfully requested",
  });
});

const PORT = 4000;

app.listen(PORT, "localhost", () => {
  console.log(`Server running on port ${PORT}`);
});
