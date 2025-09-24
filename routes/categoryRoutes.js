const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// Read-only routes
router.get("/", categoryController.getCategories);
router.get("/:id/products", categoryController.getCategoryProducts);

module.exports = router;
