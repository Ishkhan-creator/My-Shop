// models/cart.js

import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    quantity: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

// PREVENT SAME PRODUCT TWICE
cartSchema.index(
  { user: 1, product: 1 },
  { unique: true }
);

export default mongoose.model("Cart", cartSchema);