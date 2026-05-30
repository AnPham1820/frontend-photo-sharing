const express = require("express");
const router = express.Router();
const Photo = require("../db/photoModel");
const mongoose = require("mongoose");

// Count comments authored by a user across all photos
router.get("/countbyuser/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).send("ID không hợp lệ");
    }

    const countComment = await Photo.aggregate([
      { $unwind: "$comments" },
      {
        $match: {
          "comments.user_id": new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $group: {
          _id: "$comments.user_id",
          count_comments: { $sum: 1 },
        },
      },
    ]);

    res.json(countComment);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

// Return all comments authored by a user with photo thumbnail info
router.get("/ofuser/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).send("ID không hợp lệ");
    }

    const comments = await Photo.aggregate([
      { $unwind: "$comments" },
      {
        $match: {
          "comments.user_id": new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "comments.user_id",
          foreignField: "_id",
          as: "userIF",
        },
      },
      { $unwind: { path: "$userIF", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 0,
          photo_id: "$_id",
          file_name: 1,
          comment_id: "$comments._id",
          comment: "$comments.comment",
          date_time: "$comments.date_time",
          user: {
            _id: "$userIF._id",
            first_name: "$userIF.first_name",
            last_name: "$userIF.last_name",
          },
        },
      },
    ]);

    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

router.post("/commentsofphoto/:photo_id", async (req, res) => {
  const photoId = req.params.photo_id;
  const { comment, user_id } = req.body;
  try {
    await Photo.updateOne(
      {
        _id: photoId,
      },
      {
        $push: {
          comments: {
            comment: comment,
            user_id: user_id,
            date_time: new Date(),
          },
        },
      },
    );

    res.status(201).json({
      message: "success",
    });
  } catch (error) {
    console.error;
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
