// backend/controllers/orderController.js
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const sendEmail = require("../utils/sendEmail");

exports.createOrder = async (req, res, next) => {
  try {
    const { shippingAddress } = req.body;

    // Basic shipping validation
    if (
      !shippingAddress ||
      !shippingAddress.street ||
      !shippingAddress.city ||
      !shippingAddress.postalCode ||
      !shippingAddress.country
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete shipping address is required",
      });
    }

    // 1️⃣ Get user cart
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // 2️⃣ Map cart items → order items snapshot
    const orderItems = cart.items.map((item) => ({
      product: item.product?._id,
      name: item.product?.name || "Unknown Product",
      size: item.size,
      quantity: item.quantity,
      price: item.price || item.product?.price || 0,
    }));

    const totalPrice =
      cart.totalPrice ||
      orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

    // 3️⃣ Create order document
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalPrice,
      shippingAddress,
      status: "Pending",
    });

    // 4️⃣ Clear cart (items + totalPrice)
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    // 5️⃣ Send confirmation email (non-blocking)
    (async () => {
      try {
        await sendEmail({
          to: req.user.email,
          subject: `Order #${order._id} Confirmed`,
          text: `Your order ${order._id} has been placed. Total: ₹${totalPrice}`,
          html: `
            <h2>Order Confirmed</h2>
            <p>Your order <strong>${order._id}</strong> has been placed successfully.</p>
            <p>Total: <strong>₹${totalPrice}</strong></p>
          `,
        });
      } catch (emailError) {
        console.log("Email failed:", emailError.message);
      }
    })();

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("items.product");

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
