const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One cart per user
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        size: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number, // Store price at time of adding to cart
        },
      },
    ],
    totalPrice: {
      type: Number,
      default: 0,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// 🛠 Recalculate total dynamically before saving
cartSchema.pre("save", async function () {
  let total = 0;

  for (let item of this.items) {
    // If price not stored, fetch it from DB
    if (!item.price) {
      const product = await mongoose.model("Product").findById(item.product);
      item.price = product.price;
    }

    total += item.price * item.quantity;
  }

  this.totalPrice = total;
  this.updatedAt = Date.now();
});

module.exports = mongoose.model("Cart", cartSchema);
