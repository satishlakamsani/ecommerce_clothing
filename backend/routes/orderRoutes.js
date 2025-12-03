// backend/routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const { createOrder, getUserOrders, getOrderById } = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/checkout", authMiddleware, createOrder);
router.get("/", authMiddleware, getUserOrders);
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;
