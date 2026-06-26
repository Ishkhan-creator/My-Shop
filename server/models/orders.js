// models/order.js

import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    // USER

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // CUSTOMER INFO

    firstName: {
      type: String,
      required: true,
    },

    secondName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    // PRODUCTS

    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        image: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
        },

        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    // TOTAL PRICE

    totalPrice: {
      type: Number,
      required: true,
    },

    // ORDER STATUS

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Order", orderSchema);