const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const users = require("../db/userModel");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middleware/authMiddleware");
const bcrypt = require("bcrypt");
require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET;

router.post("/login", async (req, res) => {
  try {
    const { login_name, password } = req.body;

    const user = await users.findOne({
      login_name: login_name,
    });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect Password",
      });
    }

    const token = jwt.sign(
      {
        _id: user._id,
        login_name: user.login_name,
      },
      JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({
      message: "Login success",
      token,
      user: {
        _id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        location: user.location,
        description: user.description,
        occupation: user.occupation,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/user", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      location,
      description,
      occupation,
      login_name,
      password,
    } = req.body;

    if (!login_name || login_name.trim() === "") {
      return res.status(400).json({ message: "login_name is required." });
    }
    if (!password || password.trim() === "") {
      return res.status(400).json({ message: "password is required." });
    }
    if (!first_name || first_name.trim() === "") {
      return res.status(400).json({ message: "first_name is required." });
    }
    if (!last_name || last_name.trim() === "") {
      return res.status(400).json({ message: "last_name is required." });
    }

    const checkUser = await users.findOne({ login_name: login_name });
    if (checkUser) {
      return res
        .status(400)
        .json({ message: "A user with this login_name already exists." });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await users.create({
      first_name,
      last_name,
      location,
      description,
      occupation,
      login_name,
      password: hashPassword,
    });

    res.json({
      message: "Register success.",
      user: {
        _id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        location: newUser.location,
        description: newUser.description,
        occupation: newUser.occupation,
        login_name: newUser.login_name,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
});

router.get("/login", verifyToken, async (req, res) => {
  try {
    const user = await users.findById(req.user._id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
});

module.exports = router;
