import express from "express";
const app = express();
const PORT = 9898;

app.get("/", (req, res) => {
  console.log("user hit the end point", req.method);
  res.sendStatus(201);
  res.send("backend is running on 9898 ");
});

app.listen(PORT, () => console.log(`server is running on ${PORT}`));
