const express = require("express");
const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.send("User Service Root ");
});


app.listen(PORT, () => {
  console.log(` User Service running on port ${PORT}`);
});