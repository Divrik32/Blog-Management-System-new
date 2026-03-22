const express = require("express");
const router = express.Router();

const { createPost, getPosts, updatePost, deletePost, getPostsByTag, likePost, unlikePost, getPostsByCategory, getPostById } = require("../controllers/postController");

const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const { updateMyProfile, getMyProfile } = require("../controllers/userController");

// create post
router.post("/", authMiddleware, upload.single("postImage"), createPost);

// get posts
router.get("/", authMiddleware, getPosts);

// get posts by tag
router.get("/tag/:tag", getPostsByTag);

// get single post
router.get("/:id", getPostById);

// update post
router.put("/:id", authMiddleware, upload.single("postImage"), updatePost);

// delete post
router.delete("/:id", deletePost);

// add like
router.put("/like/:id", likePost);

// remove like
router.put("/unlike/:id", unlikePost);

// get posts by category
router.get("/category/:categoryId", getPostsByCategory);

module.exports = router;