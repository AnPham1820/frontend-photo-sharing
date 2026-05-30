const express = require("express");
const User = require("../db/userModel");
const router = express.Router();
const mongoose = require("mongoose");

router.post("/", async (request, response) => {});

router.get("/list", async (request, response) => {
  const userList = await User.find();
  response.json(userList);
});

router.get("/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      response.status(400).send("ID không hợp lệ");
    }

    const user = await User.findById(userId);
    res.json(user);
  } catch (error) {
    console.error(error);
  }
});

module.exports = router;
