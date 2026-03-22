const express = require("express");
const router = express.Router();

const { addComment, getComments } = require("../controllers/commentController");
const authMiddleware = require("../middleware/authMiddleware");

// add comment
router.post("/",authMiddleware, addComment);

// get comments for post
router.get("/:postId", getComments);

module.exports = router;