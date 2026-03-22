const express = require("express");
const router = express.Router();

const { createCategory, getCategories } = require("../controllers/categoryController");

// create category
router.post("/", createCategory);

// get categories
router.get("/", getCategories);

module.exports = router;