const express = require("express");
const cors = require("cors");
const models = require("./modelData/models.js");

const app = express();

app.use(cors());

app.get("/test/info", (req, res) => {
  res.status(200).json(models.schemaInfo());
});

app.get("/user/list", (req, res) => {
  res.status(200).json(models.userListModel());
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  const user = models.userModel(id);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  res.status(200).json(user);
});

app.get("/photosOfUser/:id", (req, res) => {
  const id = req.params.id;
  const photos = models.photoOfUserModel(id);
  if (!photos || photos.length === 0) {
    return res.status(400).json({ message: "No photos found for this user" });
  }
  res.status(200).json(photos);
});

const port = 8080;
app.listen(port, () => {
  console.log(`Backend is running on port ${port}`);
});
