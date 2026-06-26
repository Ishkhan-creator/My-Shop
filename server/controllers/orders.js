// controllers/order.js

import Order from "../models/orders.js";
import Cart from "../models/cart.js";


// =====================================================
// CREATE ORDER
// =====================================================

export const CreateOrder = async (req, res) => {
  try {

    const {
      firstName,
      secondName,
      phone,
    } = req.body;

    // GET USER CART

    const cart = await Cart.find({
      user: req.user._id,
    }).populate("product");

    if (cart.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // PRODUCTS ARRAY

    const products = cart.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      quantity: item.quantity,
    }));

    // TOTAL PRICE

    let totalPrice = 0;

    cart.forEach((item) => {
      totalPrice += item.product.price * item.quantity;
    });

    // CREATE ORDER

    const order = await Order.create({
      user: req.user._id,

      firstName,
      secondName,
      phone,

      products,

      totalPrice,
    });

    // CLEAR CART

    await Cart.deleteMany({
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET MY ORDERS
// =====================================================

export const GetMyOrders = async (req, res) => {
  try {

    const orders = await Order.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET ALL ORDERS
// =====================================================

export const GetAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("user")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// DELETE ORDER
// =====================================================

export const DeleteOrder = async (req, res) => {
  try {

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    await order.deleteOne();

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};