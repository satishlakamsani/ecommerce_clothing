// backend/server.js
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const errorHandler = require("./middleware/errorHandler"); // 👈 single function

const app = express();

// ---------- DB ----------
connectDB();

// ---------- MIDDLEWARE ----------
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use((req, res, next) => {
  console.log("➡️ Incoming:", req.method, req.url);
  next();
});

// ---------- HEALTH CHECK ----------
app.get("/", (req, res) => {
  res.json({ success: true, message: "🚀 Clothing E-commerce API running" });
});

// ---------- ROUTES ----------
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);      // /api/cart/add, etc.
app.use("/api/orders", orderRoutes);

// ---------- 404 HANDLER (INLINE) ----------
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Route not found ❌" });
});

// ---------- GLOBAL ERROR HANDLER ----------
app.use(errorHandler); // 👈 your middleware/errorHandler.js

// ---------- START SERVER ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
