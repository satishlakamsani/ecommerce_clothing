// backend/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { register, login, logout, getCurrentUser } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// PUBLIC ROUTES (No auth required)
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// PROTECTED ROUTES (Auth required)
router.get("/me", authMiddleware, getCurrentUser);

module.exports = router;
