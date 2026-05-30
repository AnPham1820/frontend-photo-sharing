const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const mongoose = require("mongoose");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../images"));
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/new", upload.single("photo"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file upload",
      });
    }

    const newPhoto = await Photo.create({
      file_name: req.file.filename,
      date_time: new Date(),
      user_id: req.body.user_id,
      comments: [],
    });

    res.json({
      message: "upload success",
      photo: newPhoto,
    });
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
});

router.get("/photosofuser/:id", async (request, response) => {
  try {
    const userId = request.params.id;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return response.status(400).send("ID không hợp lệ");
    }

    const photos = await Photo.aggregate([
      {
        $match: {
          user_id: new mongoose.Types.ObjectId(userId),
        },
      },

      {
        $unwind: {
          path: "$comments",
          preserveNullAndEmptyArrays: true,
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

      {
        $unwind: {
          path: "$userIF",
          preserveNullAndEmptyArrays: true,
        },
      },

      {
        $group: {
          _id: "$_id",

          file_name: { $first: "$file_name" },
          date_time: { $first: "$date_time" },
          user_id: { $first: "$user_id" },

          comments: {
            $push: {
              $cond: [
                { $ifNull: ["$comments._id", false] },

                {
                  _id: "$comments._id",
                  comment: "$comments.comment",
                  date_time: "$comments.date_time",

                  user: {
                    _id: "$userIF._id",
                    first_name: "$userIF.first_name",
                    last_name: "$userIF.last_name",
                  },
                },

                null,
              ],
            },
          },
        },
      },
      {
        $addFields: {
          comments: {
            $filter: {
              input: "$comments",
              as: "comment",
              cond: { $ne: ["$$comment", null] },
            },
          },
        },
      },
    ]);

    response.json(photos);
  } catch (error) {
    console.error(error);
    response.status(500).send("Server error");
  }
});

// Get a photo by its id with populated comments
router.get("/:id", async (request, response) => {
  try {
    const photoId = request.params.id;

    if (!mongoose.Types.ObjectId.isValid(photoId)) {
      return response.status(400).send("ID không hợp lệ");
    }

    const photos = await Photo.aggregate([
      { $match: { _id: new mongoose.Types.ObjectId(photoId) } },

      {
        $unwind: {
          path: "$comments",
          preserveNullAndEmptyArrays: true,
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

      {
        $unwind: {
          path: "$userIF",
          preserveNullAndEmptyArrays: true,
        },
      },

      {
        $group: {
          _id: "$_id",

          file_name: { $first: "$file_name" },
          date_time: { $first: "$date_time" },
          user_id: { $first: "$user_id" },

          comments: {
            $push: {
              $cond: [
                { $ifNull: ["$comments._id", false] },

                {
                  _id: "$comments._id",
                  comment: "$comments.comment",
                  date_time: "$comments.date_time",

                  user: {
                    _id: "$userIF._id",
                    first_name: "$userIF.first_name",
                    last_name: "$userIF.last_name",
                  },
                },

                null,
              ],
            },
          },
        },
      },
      {
        $addFields: {
          comments: {
            $filter: {
              input: "$comments",
              as: "comment",
              cond: { $ne: ["$$comment", null] },
            },
          },
        },
      },
    ]);

    if (!photos || photos.length === 0) {
      return response.status(404).send("Photo not found");
    }

    response.json(photos[0]);
  } catch (error) {
    console.error(error);
    response.status(500).send("Server error");
  }
});

router.get("/countphotosofuser/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).send("ID không hợp lệ");
    }

    const countPhoto = await Photo.aggregate([
      {
        $match: {
          user_id: new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $group: {
          _id: "$user_id",
          count_photos: { $sum: 1 },
        },
      },
    ]);

    res.json(countPhoto);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

module.exports = router;
