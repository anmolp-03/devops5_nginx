const express = require("express");
const app = express();
const PORT = 3002;

app.get("/", (req, res) => {
  res.send("Post Service Root ");
});


app.listen(PORT, () => {
  console.log(` Post Service running on port ${PORT}`);
});