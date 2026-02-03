const express = require("express");
const {
  createPost,
  getFeed,
  toggleLike,
  addComment
} = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getFeed);
router.post("/", authMiddleware, createPost);
router.post("/:id/like", authMiddleware, toggleLike);
router.post("/:id/comment", authMiddleware, addComment);

module.exports = router;
